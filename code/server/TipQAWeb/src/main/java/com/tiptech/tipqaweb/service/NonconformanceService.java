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
import com.tiptech.tipqaweb.dto.DefectDTO;
import com.tiptech.tipqaweb.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceDTO;
import com.tiptech.tipqaweb.dto.TraceableElementDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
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
    private MemosDAO memosDAO;
    
    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{          
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesView");

        return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
    }
    
    public NonconformanceDTO createNcFromOtherModule(NonconformanceLinkedCreateRequestDTO aRequest) throws Exception {
        boolean isNew = (aRequest.getNcsn() == 0);
        
        NonconformanceDTO ncResponse = new NonconformanceDTO();
        BeanUtils.copyProperties(ncResponse, aRequest);
        
        NcType ncType = ncTypeDAO.getNcType(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
        
        if (isNew) {
            ncResponse.setNcStatus("NEW");
            ncResponse.setRevision(0);
            
            ncResponse.setSeralized(aRequest.getTraceableElements().size() > 0);
            if (ncResponse.isSeralized()) {
                ncResponse.setQtyNc(aRequest.getTraceableElements().size());
            }
            
            ncResponse.setLotControlled(false);
            ncResponse.setSummary(getNcSummary(aRequest));
            ncResponse.setNcline(getNcLines(aRequest.getDefects(), aRequest.getBusinessUnit(), ncType.getAutofillNcdescWithSummary().equals("T"), ncResponse.getSummary()));
            ncResponse.setSerialMaster(aRequest.getTraceableElements());
            ncResponse.setNcTypeObject(ncType);
            
            ncResponse = createNonconformance(ncResponse);
            
        } else {
            //lock and update record?
        }
        
        return ncResponse;
    }
    
    public NonconformanceDTO createNonconformance(NonconformanceDTO aRequest) throws Exception {
        Nonconform nonconformance = new Nonconform();
        
        BeanUtils.copyProperties(nonconformance, aRequest); //lgh: first copy the properties that match. Maybe there are even some . . . 
        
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
        
        nonconformance.setRevision(aRequest.getRevision() + 1);
        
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
        
        nonconformanceDAO.saveNonconformance(nonconformance);
        
        aRequest.setNcsn(nonconformance.getNcsn());
        aRequest.setNcNumber(nonconformance.getNcnumber());
        
        saveNcLines(aRequest.getNcline(), aRequest.getNcsn());
        saveSerialNumbers(aRequest.getNcline(), aRequest.getSerialMaster(), aRequest.getNcsn());
        
        return aRequest;
    }
    
    public NonconformanceDTO updateNonconformance(NonconformanceDTO aRequest) {
        
        return null;
    } 
    
    private void saveSerialNumbers(List<NcLineDTO> nclines, List<TraceableElementDTO> elements, long ncsn) throws Exception {
    

        for (TraceableElementDTO element: elements) {
            NcSerialMaster serialRecord = new NcSerialMaster();
            serialRecord.setBusinessUnit(element.getBusinessUnit());
            serialRecord.setNcsn(ncsn);
            serialRecord.setModLinkFrom(element.getModLinkFrom());
            serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
            serialRecord.setSn(element.getSerialNumber());
            serialRecord.setQuantity(BigDecimal.valueOf(element.getQuantity()));
            nonconformanceDAO.saveNcSerialMaster(serialRecord);
            element.setTransactSn(serialRecord.getNcTransactSn());
        }
        
        Map<String, TraceableElementDTO> serials = new HashMap();
        
        elements.forEach((element) -> {
            serials.put(element.getSerialNumber(), element);
        });
        
        for (NcLineDTO ncline: nclines) {
            for (String sn: ncline.getSerials()) {
                NcSerialCreate record = new NcSerialCreate();
                TraceableElementDTO element = serials.get(sn);
                record.setBusinessUnit(element.getBusinessUnit());
                record.setNcsn(ncsn);
                record.setNcTransactSn(element.getTransactSn());
                record.setQuantity(BigDecimal.valueOf(element.getQuantity()));
                record.setNcLetter(ncline.getNcLetter());
                
                nonconformanceDAO.saveNcSerialCreate(record);
            }
        }
    }
    
    private List<NcLineDTO> saveNcLines(List<NcLineDTO> dtos, long aNcsn) throws Exception {
        //List<Ncline> lines = new ArrayList();
        
        for (NcLineDTO dto: dtos) {
            Ncline ncline = new Ncline();
            BeanUtils.copyProperties(ncline, dto);
            
            if (ncline.getNcsn() == 0) {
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
            nonconformanceDAO.saveNcLine(ncline, dto.getDescription(), "");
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
            
            ncline.setBusinessUnit(aBusinessUnit);
            ncline.setNcLetter(ncLetter);
            ncline.setDefectQty(defect.getFailQty());
            ncline.setSerials(defect.getSerials());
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
                record.setNcTransactSN(element.getTransactSn());
                record.setQuantity(element.getQuantity());
                record.setNcLetter(ncline.getNcLetter());
                
                createRecords.add(record);
            });
        });
        
        return null;
    }
    
}