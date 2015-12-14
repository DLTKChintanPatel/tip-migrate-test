//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaweb.dto.DefectDTO;
import com.tiptech.tipqaweb.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceDTO;
import com.tiptech.tipqaweb.dto.TraceableElementDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import com.tiptech.tipqaweb.enums.ValidationType;
import com.tiptech.tipqaweb.util.ResultPair;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceService {
  
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private DateUtils dateUtils;
    
    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{          
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesView");

        return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
    }
    
    public NonconformanceDTO createNcFromOtherModule(NonconformanceLinkedCreateRequestDTO aRequest) throws Exception {
        NonconformanceDTO ncResponse = new NonconformanceDTO();
        BeanUtils.copyProperties(aRequest, ncResponse);
        ncResponse.setWhoModified(aRequest.getLoginId());
        
        NcType ncType = setupNcType(ncResponse);
              
        ncResponse.setLotControlled(false);
        ncResponse.setSummary(getNcSummary(aRequest));
        ncResponse.setNcline(getNcLines(aRequest.getDefects(), aRequest.getBusinessUnit(), ncType.getAutofillNcdescWithSummary().equals("T"), ncResponse.getSummary()));
        ncResponse.setSerialMaster(aRequest.getTraceableElements());
        ncResponse.setSerialCreate(getSerialCreateRecords(ncResponse.getNcline(), ncResponse.getSerialMaster())); //TODO lgh: reevaluate
            
        ncResponse = createNonconformance(ncResponse);

        return ncResponse;
    }
       
    public NonconformanceDTO createNonconformance(NonconformanceDTO aRequest) throws Exception {
        boolean isNew = (aRequest.getNcsn() == 0);
        
        setupNcType(aRequest);

        if (!validateNonconformanceData(aRequest, aRequest.getNcTypeObject())) {
            return aRequest;
        }
        
        //TODO ?? Populate fields that can get data from other sources, for example work orders
       
        if (isNew) {
            aRequest.setNcStatus("NEW");
            aRequest.setRevision(0);
            
            if (!isNull(aRequest.getSerialCreate())) {
                aRequest.setSeralized(aRequest.getSerialCreate().size() > 0);
                if (aRequest.isSeralized()) {
                    aRequest.setQtyNc(aRequest.getSerialCreate().size());
                }
            }
        }

        Nonconform nonconformance = constructNonconformance(aRequest);
        
        nonconformanceDAO.saveNonconformance(nonconformance);
        
        aRequest.setNcsn(nonconformance.getNcsn());
        aRequest.setNcnumber(nonconformance.getNcnumber());
        
        saveNcLines(aRequest.getNcline(), aRequest.getNcsn());
        saveTraceableElements(aRequest.getNcline(), aRequest.getSerialMaster(), aRequest.getSerialCreate(), aRequest.getNcsn());
        
        return aRequest;
    }
    
    public NonconformanceDTO updateNonconformance(NonconformanceDTO aRequest) throws Exception {
        if (aRequest.getNcsn() == 0) {
            return createNonconformance(aRequest);
        }
        
        if (aRequest.getNcTypeObject() == null) {
            NcType ncType = ncTypeDAO.getNcType(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
            aRequest.setNcTypeObject(ncType);
            aRequest.setNcTypeRev(ncType.getTypeRev());
        }

        if (!validateNonconformanceData(aRequest, aRequest.getNcTypeObject())) {
            return aRequest;
        }
        
        Nonconform updates = constructNonconformance(aRequest);
        Nonconform fetched = nonconformanceDAO.getNonconformance(updates.getNcsn(), updates.getBusinessUnit());
        long revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
        
        BeanUtils.copyProperties(updates, fetched, "nonconformPk");
        
        fetched.setRevision(revision);
        aRequest.setRevision(revision);
        
        nonconformanceDAO.updateNonconformance(fetched);
        
        saveNcLines(aRequest.getNcline(), aRequest.getNcsn());
        saveTraceableElements(aRequest.getNcline(), aRequest.getSerialMaster(), aRequest.getSerialCreate(), aRequest.getNcsn());
        
        return aRequest;
    } 
    
    private NcType setupNcType(NonconformanceDTO aRequest) {
        NcType ncType = aRequest.getNcTypeObject();
        
        if (isNull(ncType)) {
            ncType = ncTypeDAO.getNcType(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
            aRequest.setNcTypeObject(ncType);
            aRequest.setNcTypeRev(ncType.getTypeRev());
        }
        
        return ncType;
    }
    
    private Nonconform constructNonconformance(NonconformanceDTO aRequest) throws Exception {
        Nonconform nonconformance = new Nonconform();
        
        BeanUtils.copyProperties(aRequest, nonconformance); //lgh: first copy the properties that match. Maybe there are even some . . . 
        
        //lgh: now set properties that don't match. Why don't they match? Good question.
        nonconformance.setNcPn(aRequest.getPartNumber());
        nonconformance.setNcPnRev(aRequest.getPartRev());
        nonconformance.setWorkOrder(aRequest.getOrderNum());
        nonconformance.setNcDrawNum(aRequest.getDrawingNumber());
        nonconformance.setNcDrawRev(aRequest.getDrawingRev());
        nonconformance.setNcLotQty(BigDecimal.valueOf(aRequest.getLotQty()));
        nonconformance.setNcQtyInsp(BigDecimal.valueOf(aRequest.getQtyInsp()));
        nonconformance.setNcQtyNc(BigDecimal.valueOf(aRequest.getQtyNc()));  
        nonconformance.setNcSerials(booleanToSimpleString(aRequest.isSeralized()));
        nonconformance.setNcFactoryCode(aRequest.getFactoryCode());
        nonconformance.setNcLocation(aRequest.getLocation());
        nonconformance.setNcProgramcode(aRequest.getProgramCode());
        nonconformance.setNcPartCriticality(aRequest.getPartCriticalityCode());
        nonconformance.setNcSupPn(aRequest.getSupplierPart());
        nonconformance.setNcBuyer(aRequest.getBuyer());
        nonconformance.setNcSummary(aRequest.getSummary());
        nonconformance.setCustomerNumber(aRequest.getCustomerNum());
        nonconformance.setNcCommodity(aRequest.getCommodity());
        nonconformance.setNcContract(aRequest.getContract());
        nonconformance.setNcProject(aRequest.getProject());
        nonconformance.setNcPriority(aRequest.getPriority());
        nonconformance.setNcPnCost(aRequest.getPartCost());
        nonconformance.setWhoModified(aRequest.getWhoModified());
        nonconformance.setDateModified(dateUtils.getDateTime());
        
        nonconformance.setRevision(aRequest.getRevision() + 1);
        aRequest.setRevision(nonconformance.getRevision());
        
        if (aRequest.getModLinkFrom().isEmpty()) {
            nonconformance.setOriginatingWorkOrder(aRequest.getOrderNum());
        }
        
        BigDecimal cost = aRequest.getPartCost().multiply(BigDecimal.valueOf(aRequest.getQtyNc()));
        nonconformance.setPartExtendedCost(cost);
        
        nonconformance.setNcLotControlled(booleanToSimpleString(aRequest.isLotControlled()));
        
        //lgh: make sure nullable fields have default values, since we aren't passing these up from the client yet. Maybe do this before BeanUtils.copyPoperties?
        nonconformance.setNcRev("A");
        nonconformance.setEditSerials("T");
        nonconformance.setModLinkBroken("F");
        nonconformance.setPopupComplete("F");
        nonconformance.setAttachGrpAppr(0);
        nonconformance.setIsIdentPopupRevised("F");
        nonconformance.setIsApprovalTextRevised("F");
        nonconformance.setIsApprovalAttachmentRevised("F");
        nonconformance.setIsKeyDataModified("F");
        nonconformance.setTaskPlanComplete("F");
        nonconformance.setAssocWorkOrderAdded("F");
        nonconformance.setAssocReceiverAdded("F");
        
        return nonconformance;
    }
    
    private boolean validateNonconformanceData(NonconformanceDTO aNonconformance, NcType aType) {
        ResultPair resultPair;
        boolean result = true;
        String tempMessage = "";
        
        //Validate part number
        ValidationType validation = ValidationType.fromString(aType.getPnValidate());
        resultPair = validationService.validatePart(aNonconformance.getPartNumber(), aNonconformance.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        //Validate factory code
        validation = ValidationType.fromString(aType.getFactryCdValidate());
        resultPair = validationService.validateFactory(aNonconformance.getFactory(), aNonconformance.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;
        
        //TODO the rest of the validations

        
        if (!result) {
           tempMessage = "The following validation problems occured: " + System.lineSeparator() + tempMessage;
           aNonconformance.setMessage(tempMessage);
        }
        
        return result;
    }
    
    private void saveTraceableElements(List<NcLineDTO> nclines, List<TraceableElementDTO> elements, List<NcSerialCreateDTO> createRecords, long ncsn) throws Exception {

        for (TraceableElementDTO element: elements) {
            boolean isNew = false;
            NcSerialMaster serialRecord = nonconformanceDAO.getNcSerialMaster(element.getTransactSn(), element.getBusinessUnit());
            
            if (isNull(serialRecord)) {
                serialRecord = new NcSerialMaster();
                isNew = true;
            }
            serialRecord.setBusinessUnit(element.getBusinessUnit());
            serialRecord.setNcsn(ncsn);
            serialRecord.setModLinkFrom(element.getModLinkFrom());
            serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
            serialRecord.setSn(element.getSerialNumber());
            serialRecord.setQuantity(BigDecimal.valueOf(element.getQuantity()));
            
            if (isNew) {
                nonconformanceDAO.saveNcSerialMaster(serialRecord);
            } else {
                nonconformanceDAO.updateNcSerialMaster(serialRecord);
            }
            
            BeanUtils.copyProperties(serialRecord, element);
            element.setTransactSn(serialRecord.getNcTransactSn());
        }
        
        Map<String, TraceableElementDTO> serialMasters = new HashMap();
        Map<String, NcSerialCreateDTO> serialCreates = new HashMap();
        
        elements.forEach((element) -> {
            serialMasters.put(element.getSerialNumber(), element);
        });
        
        createRecords.forEach((record) -> {
            serialCreates.put(record.getSerialNumber(), record);
        });
        
        for (NcLineDTO ncline: nclines) {
            for (String sn: ncline.getSerials()) {                 
                boolean isNew = false;
                TraceableElementDTO element = serialMasters.get(sn);
                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(ncsn, ncline.getNcLetter(), element.getTransactSn(), element.getBusinessUnit());
                
                if (isNull(record)) {
                    record = new NcSerialCreate();
                    isNew = true;
                }

                NcSerialCreateDTO createDTO = serialCreates.get(sn);
                record.setBusinessUnit(element.getBusinessUnit());
                record.setNcsn(ncsn);
                record.setNcTransactSn(element.getTransactSn());
                record.setQuantity(BigDecimal.valueOf(element.getQuantity()));
                record.setNcLetter(ncline.getNcLetter());
                
                if (isNew) {
                    nonconformanceDAO.saveNcSerialCreate(record);
                } else {
                    nonconformanceDAO.updateNcSerialCreate(record);
                }
                
                BeanUtils.copyProperties(record, createDTO);
            }
        }
    }
    
    private List<NcLineDTO> saveNcLines(List<NcLineDTO> dtos, long aNcsn) throws Exception {
        //List<Ncline> lines = new ArrayList();
        
        for (NcLineDTO dto: dtos) {
            boolean isNew = false;
            Ncline ncline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            
            if (isNull(ncline)) {
                ncline = new Ncline();
                isNew = true;
            }
            
            BeanUtils.copyProperties(dto, ncline, "nclinePk");
            
            if (isNew) {
                ncline.setNcsn(aNcsn);
                dto.setNcsn(aNcsn);
                
                //lgh: for a new record, set the defaults since we aren't passing them in yet.
                ncline.setPopupComplete("F");
                ncline.setIsPopupRevised("F");
                ncline.setIsAttachmentRevised("F");
                ncline.setDetailTaskPlanReq("F");
                ncline.setIsLetterDeleted("F");
                ncline.setAttachmentGrpInvestigation(0);
                ncline.setIsInvestAttachmentRevised("F");
                ncline.setIsInvestTextRevised("F");
                ncline.setInvestigationMtsn(0L);
            }
            
            ncline.setLineQty(BigDecimal.valueOf(dto.getDefectQty()));
            ncline.setNdate(dateUtils.getDateTime());
           
            if (isNew) {
                ncline.setRevision(1);
                nonconformanceDAO.saveNcLine(ncline, dto.getDescription(), "");
            } else {
                ncline.setRevision(ncline.getRevision() + 1);
                nonconformanceDAO.updateNcLine(ncline, dto.getDescription(), "");
            }
            
            BeanUtils.copyProperties(ncline, dto);
            dto.setDescriptionMTSN(ncline.getNclineMtsn());
        }
        
        return dtos;
    }
    
    private String getNcSummary(NonconformanceLinkedCreateRequestDTO aRequest) {
        return "W/O: " + aRequest.getOrderNum() 
                + "  Operation: " + aRequest.getOperationCode() 
                + "  Step Order: " + aRequest.getStepOrder() 
                + "  Part Number: " + aRequest.getPartNumber();
    }
    
    private List<NcLineDTO> getNcLines(List<DefectDTO> defects, String aBusinessUnit, boolean isAutoFillSummary, String aSummary) {
        List<NcLineDTO> nclines = new ArrayList();
        String ncLetter = "";
        String nl = System.lineSeparator();
        
        for (DefectDTO defect: defects) {
            NcLineDTO ncline = new NcLineDTO();
            String tempDescription = "";
            ncLetter = StringHelper.IncRevLetter(ncLetter);
            
            ncline.setDefectCode(defect.getDefectCode());
            
            if (ncLetter.equals("A") && isAutoFillSummary && !aSummary.isEmpty()) {
                tempDescription = aSummary + nl + nl;  
            }
            
            if (!defect.getInstructions().isEmpty()) {
                tempDescription += defect.getInstructions() + nl + nl;
            }
            
            if (!defect.getRemarks().isEmpty()) {
                tempDescription += defect.getRemarks() + nl + nl;
            }
            
            if (!defect.getMeasurementText().isEmpty()) {
                tempDescription += defect.getMeasurementText();
            }

            ncline.setDescription(tempDescription);
            ncline.setLoginId(defect.getLoginId());
            ncline.setBusinessUnit(aBusinessUnit);
            ncline.setNcLetter(ncLetter);
            ncline.setDefectQty(defect.getFailQty());
            ncline.setSerials(defect.getSerials());
            ncline.setDefectLocation(defect.getDefectLocation());
            ncline.setModLinkFrom(defect.getModLinkFrom());
            ncline.setModLinkSn(defect.getModLinkSn());
            
            nclines.add(ncline);
        }

        return nclines;
    }
    
    private List<NcSerialCreateDTO> getSerialCreateRecords(List<NcLineDTO> nclines, List<TraceableElementDTO> elements) throws Exception {
        List<NcSerialCreateDTO> createRecords = new ArrayList();
        Map<String, TraceableElementDTO> serials = new HashMap();
        
        elements.forEach((element) -> {
            serials.put(element.getSerialNumber(), element);
        });
        
        nclines.forEach((ncline) -> {
            ncline.getSerials().forEach((sn) -> {
                NcSerialCreateDTO record = new NcSerialCreateDTO();
                TraceableElementDTO element = serials.get(sn);
                record.setBusinessUnit(element.getBusinessUnit());
                record.setSerialNumber(sn);   
                record.setQuantity(element.getQuantity());

                //lgh: probably don't have these yet, but just in case.
                record.setNcTransactSn(element.getTransactSn());
                record.setNcLetter(ncline.getNcLetter());
                
                createRecords.add(record);
            });
        });
        
        return createRecords;
    }
    
}