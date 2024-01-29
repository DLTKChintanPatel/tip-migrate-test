//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ContractDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDispositionManagerDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceLineDao;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NcApprovalResultListDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDataDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialDataDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import com.tiptech.tipqaservices.dto.DefectDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.TraceableElementDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.util.NCUtils;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.DispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.enums.NonconformanceStatus;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import edu.emory.mathcs.backport.java.util.Collections;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import static java.util.Objects.nonNull;
import org.apache.commons.lang.ArrayUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.Locale;


import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.lang.reflect.InvocationTargetException;
import java.nio.charset.StandardCharsets;
import java.security.InvalidParameterException;
import org.zefer.pd4ml.PD4Constants;
import org.zefer.pd4ml.PD4ML;

@Service(value = "NonconformanceService")
@Scope("singleton")
public class NonconformanceService {

    final static Logger logger = LogManager.getLogger(NonconformanceService.class);

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    NonconformanceClosureService nonconformanceClosureService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    DefectCodesDAO defectCodesDAO;

    @Autowired
    DispositionCodesDAO dispositionCodesDAO;

    @Autowired
    DefectLocationDAO defectLocationDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private AgingService agingService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ContractDAO contractDAO;

    @Autowired
    private TransactionDAO transactionDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private NonconformanceDispositionManagerDAO nonconformanceDispositionManagerDAO;

    @Autowired
    private NonconformanceLineDao nonconformanceLineDAO;
    
    @Autowired
    private WorkOrderService workOrderService;

    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{
        if (isNull(aPortalRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aPortalRequest, PortalRequestDTO.class));
        }

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesView");
//        return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);

        List<Nonconform> results = nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
        List<PortalNonconformanceResponseDTO> nonconformanceList = new ArrayList(results.size());
        for (Nonconform nonconformance: results){
            if (!exportLicenseSvc.exportRestricted(nonconformance.getNcPn(), "", true)) {            
                PortalNonconformanceResponseDTO response = new PortalNonconformanceResponseDTO();
                response.setSiteCode(nonconformance.getSiteCode());
                response.setBusinessUnit(nonconformance.getBusinessUnit());
                response.setNcNumber(nonconformance.getNcnumber());
                response.setNcStatus(nonconformance.getNcStatus());
                response.setNcPn(nonconformance.getNcPn());
                response.setNcDateCreat(nonconformance.getNcDateCreat());
                response.setNcDateCls(nonconformance.getNcDateCls());
                response.setNcSummary(nonconformance.getNcSummary());
                response.setNcLocation(nonconformance.getNcLocation());
                response.setNcProgramCode(nonconformance.getNcProgramcode());
                nonconformanceList.add(response);
            }
        }
        return nonconformanceList;
    }

    public NonconformanceDTO getNonconformance(NonconformanceGetRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceGetRequestDTO.class));
        }

        NonconformanceDTO ncResponse = new NonconformanceDTO();
//        Nonconform nonconformance = nonconformanceDAO.getNonconformance(aRequest.getNcsn(), aRequest.getBusinessUnit());
        Nonconform nonconformance = nonconformanceDAO.getNonconformance(aRequest.getncnumber(), aRequest.getBusinessUnit());
        PropertyHelper.copyProperties(nonconformance, ncResponse, PropertyHelper.getNullPropertyNames(nonconformance));

        List<NcLineDTO> nclines = getNclineDTOs(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
        List<TraceableElementDTO> traceableElements = getTraceableElements(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
        List<NcSerialCreateDTO> serialCreates = getSerialCreates(ncResponse.getNcsn(), ncResponse.getBusinessUnit());

        syncSerials(nclines, traceableElements, serialCreates);
        
        ncResponse.setStepOrder((nonconformance.getStepOrder() != null) ? nonconformance.getStepOrder().toString() : "");       //Long to string. 
        ncResponse.setStepOrderSub((nonconformance.getStepOrderSub() != null) ? nonconformance.getStepOrderSub().toString() : "");

        ncResponse.setNcline(nclines);
        ncResponse.setSerialMaster(traceableElements);
        ncResponse.setSerialCreate(serialCreates);

        ncResponse.setLoginId(aRequest.getLoginId());
        ncResponse.setSeralized(("T").equals(nonconformance.getNcSerials()));
        ncResponse.setLotControlled(("T").equals(nonconformance.getNcLotControlled()));

        setupNcType(ncResponse);
        setupNcPwadmin(ncResponse);

        ncResponse.setNcPnDesc(getPartDescription(ncResponse.getNcPn(), ncResponse.getBusinessUnit()));

        boolean lockRecord = isNull(aRequest.getLockRecord()) ? true : aRequest.getLockRecord(); //If opening the NC in read-only mode do not lock.
        if (lockRecord) {   
            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(ncResponse.getNcsn(), "NC", ncResponse.getLoginId(), ncResponse.getBusinessUnit());
            if (!lockResponse.isSuccess()) {
                ncResponse.setMessage(lockResponse.getMessage());
                ncResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }

        return ncResponse;
    }

    public String getPartDescription(String partNumber, String businessUnit) {
        GItemMaster part = itemDAO.getItemMaster(partNumber, businessUnit, userService.getParentBusinessUnit(businessUnit));
        String description = "";

        if (nonNull(part)) {
            description = part.getPartDesc();
        }

        return description;
    }


    private List<TraceableElementDTO> getTraceableElements(long ncsn, String businessUnit) {
        List<NcSerialMaster> ncSerialMasters = nonconformanceDAO.getNcSerialMasters(ncsn, businessUnit);
        List<TraceableElementDTO> traceableElements = new ArrayList();

        for (NcSerialMaster master : ncSerialMasters) {
            TraceableElementDTO element = new TraceableElementDTO();
            PropertyHelper.copyProperties(master, element, PropertyHelper.getNullPropertyNames(master));
            element.setSerialNumber(master.getSn());
            element.setTransactSn(master.getNcTransactSn());

            traceableElements.add(element);
        }

        return traceableElements;
    }

    private List<NcSerialCreateDTO> getSerialCreates(long ncsn, String businessUnit) {
        List<NcSerialCreate> ncSerialCreates = nonconformanceDAO.getNcSerialCreates(ncsn, businessUnit);
        List<NcSerialCreateDTO> traceableElements = new ArrayList();

        for (NcSerialCreate master : ncSerialCreates) {
            NcSerialCreateDTO element = new NcSerialCreateDTO();
            PropertyHelper.copyProperties(master, element, PropertyHelper.getNullPropertyNames(master));

            traceableElements.add(element);
        }

        return traceableElements;
    }

    private List<NcLineDTO> getNclineDTOs(long ncsn, String businessUnit) {
        List<NcLineDTO> ncLineDTOs = new ArrayList();

        List<Ncline> nclineRecords = nonconformanceDAO.getNclines(ncsn, businessUnit);

        for (Ncline ncline : nclineRecords) {
            NcLineDTO dto = new NcLineDTO();
            PropertyHelper.copyProperties(ncline, dto, PropertyHelper.getNullPropertyNames(ncline));

            MemoRequestDTO memoReq = new MemoRequestDTO();
            memoReq.setModuleType("NC");
            memoReq.setMtsn(dto.getNclineMtsn());
            memoReq.setrStatus("A");
            MemoResponseDTO memo = memoService.getMemoText(memoReq, dto.getBusinessUnit());

            dto.setDescription(memo.getMemoHtml());

            ncLineDTOs.add(dto);
        }

        return ncLineDTOs;
    }

    private void syncSerials(List<NcLineDTO> lines, List<TraceableElementDTO> traceableElements, List<NcSerialCreateDTO> serialCreates) {
        if (isNull(lines)){
            throw new IllegalArgumentException(DebugUtility.objToString(lines, List.class));
        }
        if (isNull(traceableElements)){
            throw new IllegalArgumentException(DebugUtility.objToString(traceableElements, List.class));
        }
        if (isNull(serialCreates)){
            throw new IllegalArgumentException(DebugUtility.objToString(serialCreates, List.class));
        }

        Map<Long, String> transactToSerial = new HashMap();
        Map<Long, String> transactToLot = new HashMap();
        Map<String, NcLineDTO> letterToLine = new HashMap();

        traceableElements.forEach((element) -> {
            transactToSerial.put(element.getTransactSn(), element.getSerialNumber());
        });

        traceableElements.forEach((element) -> {
            transactToLot.put(element.getTransactSn(), element.getLotCode());
        });

        lines.forEach((line) -> {
            line.setSerials(new ArrayList());
            letterToLine.put(line.getNcLetter(), line);
        });

        serialCreates.forEach((record) -> {
            record.setSerialNumber(transactToSerial.get(record.getNcTransactSn()));
            record.setLotCode(transactToLot.get(record.getNcTransactSn()));
            NcLineDTO line = letterToLine.get(record.getNcLetter());
            line.getSerials().add(record.getSerialNumber());
        });
    }

    public NonconformanceDTO createNcFromOtherModule(NonconformanceLinkedCreateRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceLinkedCreateRequestDTO.class));
        }

        NonconformanceDTO ncResponse = new NonconformanceDTO();
        BeanUtils.copyProperties(aRequest, ncResponse, PropertyHelper.getNullPropertyNames(aRequest));

    //    NcType ncType =
        setupNcType(ncResponse);
        
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());

        Boolean tracebyLotCode = false;
        //JPC todo: Refactor all this into createNonconformance so the ncLine can be created after the lookup of work order to get part number and order qty.
        // this method calls createNonconformance with a param saying created from other module or have it just check the ModLinkFrom.
        if (isNullorEmpty(aRequest.getNcPn())) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
            if (gWorkOrders == null) {
                throw new Exception("Error: This Work Order is invalid: " + aRequest.getWorkOrder());
            }
            aRequest.setNcPn(gWorkOrders.getPartNumber());
            aRequest.setNcPnRev(gWorkOrders.getPartRevision());
            GItemMaster gItemMaster = itemDAO.getItemMaster(
                    gWorkOrders.getPartNumber(),
                    aRequest.getBusinessUnit(),
                    gBusinessUnit.getParentBu());
            if (!isNull(gItemMaster))
                tracebyLotCode = "T".equals(gItemMaster.getTraceByLotCode());
        }

        ncResponse.setNcSummary(getNcSummary(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder(), aRequest.getNcPn()));//
        ncResponse.setNcline(getNcLines(aRequest.getDefects(), aRequest.getBusinessUnit(), ""));//, ncType.getAutofillNcdescWithSummary().equals("T"), ncResponse.getNcSummary()));
        
        List<TraceableElementDTO> traceableElements = aRequest.getTraceableElements();
        Boolean serialized = !traceableElements.isEmpty();
        Boolean lotControlled = (!serialized
                && "T".equals(gBusinessUnit.getAutoCreateConfiguration()) 
                && "T".equals(gBusinessUnit.getWorkOrderAsLotCode()) 
                && !StringHelper.isNullorEmpty(aRequest.getWorkOrder())
                && !isNullorEmpty(aRequest.getNcPn())
                && tracebyLotCode);
        ncResponse.setLotControlled(lotControlled);
        
        if (lotControlled) {
            List<IpTransact> ipTransactionList = transactionDAO.getTransactionList(aRequest.getBusinessUnit(), aRequest.getModLinkSn());
            TraceableElementDTO traceableElement;
            for (IpTransact ipTrans: ipTransactionList) {
                traceableElement = new TraceableElementDTO();
                traceableElement.setBusinessUnit(ipTrans.getBusinessUnit());
                traceableElement.setLotCode(ipTrans.getLotCode());
                traceableElement.setSerialNumber(ipTrans.getSerialNum());
                traceableElement.setDateCode(ipTrans.getDateCode());
                traceableElement.setHeatCode(ipTrans.getHeatCode());
                traceableElement.setQuantity(ipTrans.getQuantity());
                traceableElement.setModLinkTransactSn(ipTrans.getIpTransactSn());
                traceableElement.setModLinkFrom("IP");
                traceableElements.add(traceableElement);
            }
        }        
                
        ncResponse.setSerialMaster(traceableElements);
        
        if (lotControlled) 
            ncResponse.setSerialCreate(getLotCreateRecords(ncResponse.getNcline(), ncResponse.getSerialMaster()));
        else if (serialized)
            ncResponse.setSerialCreate(getSerialCreateRecords(ncResponse.getNcline(), ncResponse.getSerialMaster())); //TODO lgh: reevaluate

        ncResponse = createNonconformance(ncResponse, false);

        //Update IP serials and criteria (ip_result) for the new Nonconformance.
        if ("IP".equalsIgnoreCase(aRequest.getModLinkFrom())) {
            //Can this be forked into another thread or some kind of async call?  Don't need to wait for this to finish.
            updateIpForNewNc(ncResponse, aRequest);
        }

        return ncResponse;
    }

    public void updateIpForNewNc(NonconformanceDTO ncRecord, NonconformanceLinkedCreateRequestDTO ipData) throws Exception {
        if (isNull(ncRecord)){
            throw new IllegalArgumentException(DebugUtility.objToString(ncRecord, NonconformanceDTO.class));
        }
        if (isNull(ipData)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipData, NonconformanceLinkedCreateRequestDTO.class));
        }

        //Update IP Serials with NCSN  (ip_transact)
        //Update IP Criteria with NCSN  (ip_result)
        for (TraceableElementDTO row: ipData.getTraceableElements()) {
            IpTransact ipTransact = transactionDAO.getIpTransact(ipData.getBusinessUnit(), row.getModLinkTransactSn());
            ipTransact.setChildNcsn(ncRecord.getNcsn());
            transactionDAO.saveIpTransact(ipTransact);
        }
        for (DefectDTO row: ipData.getDefects()) {
            IpResult ipResult = inspectionDAO.getIpResult(ipData.getBusinessUnit(), ipData.getModLinkSn(), row.getCritCode(), row.getCritSN(), row.getCritType());
            ipResult.setChildNcsn(ncRecord.getNcsn());
            inspectionDAO.saveIpResult(ipResult);
        }
    }

    public NonconformanceDTO createNonconformance(NonconformanceDTO aRequest) throws Exception {
        return createNonconformance(aRequest, true);
    }
    
    private NonconformanceDTO createNonconformance(NonconformanceDTO aRequest, Boolean standalone) throws Exception {
        if (isNull(aRequest) || isNull(aRequest.getSerialMaster())){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        boolean isNew = (aRequest.getNcsn() == 0);

        aRequest.setWhoModified(aRequest.getLoginId());

        GItemMaster part = null;
        GWorkOrders gWorkOrders = null;
        NcType ncType = setupNcType(aRequest);
        setupNcPwadmin(aRequest);

        //TODO ?? Populate fields that can get data from other sources, for example work orders

        if (isNew) {
            aRequest.setNcStatus("NEW");
            aRequest.setRevision(0);


            gWorkOrders = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
            if (gWorkOrders == null) {
                throw new Exception("Error: This Work Order is invalid: " + aRequest.getWorkOrder());
            }

            if (aRequest.getNcLotQty() == null) {
                aRequest.setNcLotQty(gWorkOrders.getOrderQty());
            }

            if (isNullorEmpty(aRequest.getNcPn())) {
                aRequest.setNcPn(gWorkOrders.getPartNumber());
                aRequest.setNcPnRev(gWorkOrders.getPartRevision());
            }

            part = itemDAO.getItemMaster(aRequest.getNcPn(), aRequest.getBusinessUnit(), userService.getParentBusinessUnit(aRequest.getBusinessUnit()));

            if (isNullorEmpty(aRequest.getNcSummary())) {
                aRequest.setNcSummary(getNcSummary(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder(), aRequest.getNcPn()));
            }

            if (ncType.getAutofillNcdescWithSummary().equals("T")) {
                prependSummaryToNcLineDescription(aRequest.getNcline(), aRequest.getNcSummary());
            }

            if (!isNull(aRequest.getSerialMaster()) && (!aRequest.isLotControlled())) {
                aRequest.setSeralized(aRequest.getSerialMaster().size() > 0);
                if (aRequest.isSeralized()) {
                    aRequest.setNcQtyNc(BigDecimal.valueOf(aRequest.getSerialMaster().size()));
                }
            }
            
            if (standalone && !aRequest.isSeralized()) {
                GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());

                Boolean lotControlled = ("T".equals(gBusinessUnit.getAutoCreateConfiguration()) 
                        && "T".equals(gBusinessUnit.getWorkOrderAsLotCode()) 
                        && !StringHelper.isNullorEmpty(aRequest.getWorkOrder())
                        && !isNull(part)
                        && "T".equals(part.getTraceByLotCode()));
                aRequest.setLotControlled(lotControlled);

                if (lotControlled) {
                    List<TraceableElementDTO> traceableElements = new ArrayList();
                    TraceableElementDTO traceableElement;
                    traceableElement = new TraceableElementDTO();
                    traceableElement.setBusinessUnit(aRequest.getBusinessUnit());
                    traceableElement.setLotCode(aRequest.getWorkOrder());
                    traceableElement.setQuantity(gWorkOrders.getOrderQty());
                    traceableElements.add(traceableElement);
                    aRequest.setSerialMaster(traceableElements);
                    aRequest.setSerialCreate(getLotCreateRecords(aRequest.getNcline(), aRequest.getSerialMaster()));
                }        
            }    
        }

        Nonconform nonconformance = constructNonconformRecordFromDTO(aRequest);

        if (isNew) {
            nonconformance.setNcDateCreat(dateUtils.getCurrentDBDate());
            nonconformance.setNcInspector(aRequest.getLoginId());
            nonconformance.setOriginatingWorkOrder(aRequest.getWorkOrder());
            nonconformance.setTypeSrClass(aRequest.getNcTypeObject().getTypeSrClass());
            nonconformance.setCheckedStatus("O"); //lgh - 12/17/2015: This is being defaulted to O in udmNcProcess in Delphi. Not sure where and if it is ever changed.

            if (gWorkOrders != null) {
                if (isNullorEmpty(nonconformance.getWorkSupervisor()) && nonNull(gWorkOrders.getWorkSupervisor())) {
                    nonconformance.setWorkSupervisor(gWorkOrders.getWorkSupervisor());
                }

                if (isNullorEmpty(nonconformance.getNcProject()) && nonNull(gWorkOrders.getProject())) {
                    nonconformance.setNcProject(gWorkOrders.getProject());
                }

                if (isNullorEmpty(nonconformance.getPlanner()) && nonNull(gWorkOrders.getPlanner())) {
                    nonconformance.setPlanner(gWorkOrders.getPlanner());
                }

                if (isNullorEmpty(nonconformance.getFracasIdentifier()) && nonNull(gWorkOrders.getFracasIdentifier())) {
                    nonconformance.setFracasIdentifier(gWorkOrders.getFracasIdentifier());
                }

                if (isNullorEmpty(nonconformance.getProductGroup()) && nonNull(gWorkOrders.getProductGroup())) {
                    nonconformance.setProductGroup(gWorkOrders.getProductGroup());
                }

                if (isNullorEmpty(nonconformance.getProductSubgroup()) && nonNull(gWorkOrders.getProductSubgroup())) {
                    nonconformance.setProductSubgroup(gWorkOrders.getProductSubgroup());
                }

                if ((isNull(nonconformance.getNcPnCost()) || nonconformance.getNcPnCost().equals(BigDecimal.ZERO)) && nonNull(gWorkOrders.getPartStdCost())) {
                    nonconformance.setNcPnCost(gWorkOrders.getPartStdCost());
                }
            }

            GContract contract = contractDAO.getContract(nonconformance.getNcProject(), nonconformance.getBusinessUnit());
            if (nonNull(contract)) {
                if (isNullorEmpty(nonconformance.getNcPriority()) && nonNull(contract.getPriorityRating())) {
                    nonconformance.setNcPriority(contract.getPriorityRating());
                }

                if (isNullorEmpty(nonconformance.getNcContract()) && nonNull(contract.getContract())) {
                    nonconformance.setNcContract(contract.getContract());
                }
            }

            List<GProgramProjectRel> records = contractDAO.getProgramProjectRel(nonconformance.getNcProject(), nonconformance.getBusinessUnit(), userService.getParentBusinessUnit(nonconformance.getBusinessUnit()));
            if (nonNull(records) && records.size() == 1) {
                if (isNullorEmpty(nonconformance.getNcProgramcode()) && nonNull(records.get(0).getProgramCode())) {
                    nonconformance.setNcProgramcode(records.get(0).getProgramCode());
                }
            }
          
            if (nonNull(part)) {
                aRequest.setNcPnDesc(part.getPartDesc());

                if (isNullorEmpty(nonconformance.getProductGroup()) && nonNull(part.getProdGroup())) {
                    nonconformance.setProductGroup(part.getProdGroup());
                }

                if (isNullorEmpty(nonconformance.getProductSubgroup()) && nonNull(part.getProductSubgroup())) {
                    nonconformance.setProductSubgroup(part.getProductSubgroup());
                }

                if ((isNull(nonconformance.getNcPnCost()) || nonconformance.getNcPnCost().equals(BigDecimal.ZERO)) && nonNull(part.getPartStdCost())) {
                    nonconformance.setNcPnCost(part.getPartStdCost());
                }

                if (isNullorEmpty(nonconformance.getNcPnRev()) && nonNull(part.getPartRevision())) {
                    nonconformance.setNcPnRev(part.getPartRevision());
                }

                if (isNullorEmpty(nonconformance.getNcCommodity()) && nonNull(part.getCommRefNum())) {
                    nonconformance.setNcCommodity(part.getCommRefNum());
                }

                if (isNullorEmpty(nonconformance.getNcModelNumber()) && nonNull(part.getModelNumber())) {
                    nonconformance.setNcModelNumber(part.getModelNumber());
                }

                if (isNullorEmpty(nonconformance.getNcPartCriticality()) && nonNull(part.getPartCriticalityCode())) {
                    nonconformance.setNcPartCriticality(part.getPartCriticalityCode());
                }

                if (isNullorEmpty(nonconformance.getNcDrawNum()) && nonNull(part.getDrawingNumber())) {
                    nonconformance.setNcDrawNum(part.getDrawingNumber());
                }

                if (isNullorEmpty(nonconformance.getPartFamily()) && nonNull(part.getPartFamily())) {
                    nonconformance.setPartFamily(part.getPartFamily());
                }

                if (isNullorEmpty(nonconformance.getNcBuyer()) && nonNull(part.getPartBuyer())) {
                    nonconformance.setNcBuyer(part.getPartBuyer());
                }

                if (isNullorEmpty(nonconformance.getPlanner()) && nonNull(part.getPartPlanner())) {
                    nonconformance.setPlanner(part.getPartPlanner());
                }

                if (isNullorEmpty(nonconformance.getNcFactoryCode()) && nonNull(part.getFactoryCode())) {
                    nonconformance.setNcFactoryCode(part.getFactoryCode());
                }

                //mob 3/31/16 #32187: Added validation
                String resp = validateNonconformanceData(nonconformance, aRequest.getNcTypeObject());
                if (!resp.equals("")) {
                    aRequest.setMessage(resp);
                    return aRequest;
                }
                
                if("T".equals(ncType.getUseSerialFromSn()) && "T".equals(ncType.getForceSerialUse()) && !isNull(aRequest.getSerialMaster()) && (aRequest.getSerialMaster().size() <= 0)){
                    if("T".equals(part.getTraceBySerialNumber())){
                        logger.error("The selected NC type forces use of serial numbers and the work order requires serial numbers but no serial numbers are assoicated to the work order.");
                        aRequest.setMessage("The selected NC type forces use of serial numbers and the work order requires serial numbers but no serial numbers are assoicated to the work order.");
                        aRequest.setMessageType(EnumTypes.MESSAGE_TYPE.INFO); 
                        return aRequest;
                    }  
                }
            }
        }

        nonconformanceDAO.saveNonconformance(nonconformance);
        agingService.saveAgingInfo("NC", nonconformance.getNcsn(), "-", nonconformance.getNcStatus(),
                            nonconformance.getNcWhoResp(), nonconformance.getNcDeptResp(), nonconformance.getNcRev(),
                            null, aRequest.getLoginId(), nonconformance.getBusinessUnit());

        createNcEmail(nonconformance, aRequest.getLoginId());

//        aRequest.setNcsn(nonconformance.getNcsn());
//        aRequest.setNcnumber(nonconformance.getNcnumber());
//        aRequest.setNcDateCreat(nonconformance.getNcDateCreat());

        copyProperties(nonconformance, aRequest, getNullPropertyNames(nonconformance));

        saveNcLines(aRequest.getNcline(), aRequest.getNcsn(), aRequest.getLoginId(), aRequest.getBusinessUnit());
        
        if (aRequest.isSeralized() || aRequest.isLotControlled())
            saveTraceableElements(aRequest);

        doMrbUpdloadCreate(nonconformance);

        RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        if (!lockResponse.isSuccess()) {
            aRequest.setMessage(lockResponse.getMessage());
            aRequest.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return aRequest;
    }

    public NonconformanceDTO updateNonconformance(NonconformanceDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        if (aRequest.getNcsn() == 0) {
            NonconformanceDTO response = createNonconformance(aRequest, false);
            
            workOrderService.updateWorkOrderOperationStepCounts(response.getBusinessUnit(), response.getWorkOrder(), response.getOperationCode(), Long.valueOf(response.getStepOrder()), Long.valueOf(response.getStepOrderSub()));
            
            return response;
        }

        setupNcType(aRequest);
        setupNcPwadmin(aRequest);

        Nonconform updates = constructNonconformRecordFromDTO(aRequest);
        updates.setWhoModified(aRequest.getLoginId());  //mob 4/2/16 #32258

        long revision = updateNonconformance(updates, aRequest.getLoginId(), PropertyHelper.getAllPropertyNames(aRequest));
        BeanUtils.copyProperties(updates, aRequest);  //Copy changes made by DB triggers back to response.  

        if (revision > -1) {
            aRequest.setRevision(revision);
        }

        saveNcLines(aRequest.getNcline(), aRequest.getNcsn(), aRequest.getLoginId(), aRequest.getBusinessUnit());
        if (aRequest.isSeralized() || aRequest.isLotControlled())
          saveTraceableElements(aRequest);

        aRequest.setNcPnDesc(getPartDescription(aRequest.getNcPn(), aRequest.getBusinessUnit()));
        
        workOrderService.updateWorkOrderOperationStepCounts(updates.getBusinessUnit(), updates.getWorkOrder(), updates.getOperationCode(), updates.getStepOrder(), updates.getStepOrderSub());

        return aRequest;
    }

    private long updateNonconformance(Nonconform updates, String loginId, String... updateProperties) throws Exception {
        if (isNull(updates)){
            throw new IllegalArgumentException(DebugUtility.objToString(updates, Nonconform.class));
        }

        long revision = -1;

        Nonconform fetched = nonconformanceDAO.getNonconformance(updates.getNcsn(), updates.getBusinessUnit());
        updates.setRevision(fetched.getRevision()); //lgh: trust the database over what was passed in. Set before we compare values.

        if (PropertyHelper.isModified(fetched, updates, true, updateProperties)) {
            revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
            updates.setNonconformPk(fetched.getNonconformPk());

            String previousResp = fetched.getNcWhoResp();
            String previousStatus = fetched.getNcStatus();
            String[] ignorePropertiesArr = PropertyHelper.getNullPropertyNames(updates);
            //mob 4/5/16 #32246: Exclude ncDateCreat during update; it doesn't need to be updated and causes data loss.
            if (fetched.getRevision() > 0) {
                ignorePropertiesArr = (String[])ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(updates), new String[]{"ncDateCreat"});
            }

            BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);
            fetched.setRevision(revision);

            nonconformanceDAO.updateNonconformance(fetched);
            
            if (!previousStatus.equals(fetched.getNcStatus()) || !previousResp.equals(fetched.getNcWhoResp())) {
                agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                        fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                        null, loginId, fetched.getBusinessUnit());
            }

            if (!"CLS".equals(fetched.getNcStatus()) && !previousResp.equals(fetched.getNcWhoResp())) {
                createNcEmail(fetched, loginId);
            }
            
            BeanUtils.copyProperties(fetched, updates);  //Copy all changes back to updates so the caller/client can have them.  
        }

        return revision;
    }

    private NonconformanceStatus getNextConfiguredStatus(NcType anNcType, NonconformanceStatus currentStatus) {
        if (isNull(currentStatus)){
            throw new IllegalArgumentException(DebugUtility.objToString(currentStatus, NonconformanceStatus.class));
        }
        //TODO get status order from NC_STATUS table. Using standard order for now. Also hard coded, have to check NC_TYPE for allowed next status.
        NonconformanceStatus result = currentStatus;
        boolean isStatusFound = false;

        while (!isStatusFound) {
            result = result.getNext();
            isStatusFound = statusIsConfigured(anNcType, result);
        }

        return result;
    }

    private Boolean statusIsConfigured(NcType anNcType, NonconformanceStatus aStatus) {
        if (isNull(anNcType)){
            throw new IllegalArgumentException(DebugUtility.objToString(anNcType, NcType.class));
        }
        if (isNull(aStatus)){
            throw new IllegalArgumentException(DebugUtility.objToString(aStatus, NonconformanceStatus.class));
        }
        Boolean isStatusFound;

        switch (aStatus) {
            case SPR:
                isStatusFound = "T".equals(anNcType.getActivateSpr());
                break;
            case WCA1:
                isStatusFound = "T".equals(anNcType.getActivateNca());
                break;
            case WPD:
                isStatusFound = "T".equals(anNcType.getActivatePre());
                break;
            case WD:
                isStatusFound = "T".equals(anNcType.getActivateDis());
                break;
            case WA:
                isStatusFound = "T".equals(anNcType.getActivateApp());
                break;
            case WCL:
                isStatusFound = "T".equals(anNcType.getActivateCls()); //? No changes or adding of WCA2?
                break;
            case CLS:
                isStatusFound = true; //based on JPC's comments"T".equals(anNcType.getActivateCls()); //??
                break;
            default:
                isStatusFound = false;
                break;
        }

        return isStatusFound;
    }

    public NonconformanceDTO processToNextStatus(NonconformanceDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        NonconformanceDTO responseDTO = new NonconformanceDTO();
        BeanUtils.copyProperties(aRequest, responseDTO);
        Boolean done = false;

        Nonconform nonconformance = constructNonconformRecordFromDTO(aRequest);

        NonconformanceStatus originalStatus = NonconformanceStatus.valueOf(nonconformance.getNcStatus().toUpperCase(Locale.US));
        //NonconformanceStatus finalStatus = getNextConfiguredStatus(responseDTO.getNcTypeObject(), originalStatus);
        NonconformanceStatus tempStatus = originalStatus;
        NcType anNcType = setupNcType(responseDTO);
        NcPwadmin ncPwadminObject = setupNcPwadmin(responseDTO);
        
        do {
            tempStatus = tempStatus.getNext();
            switch (tempStatus) {
                case SPR:
                    //Processing out of new, update Hold AT values.
                    setNCHoldAtValues(anNcType.getEnableNcHold(), nonconformance);
                    
                    if ("T".equals(anNcType.getActivateSpr()) && "T".equals(ncPwadminObject.getSprvsrApprReq()))
                        done = processToSPR(nonconformance);
                    break;
                case WCA1:
                    if ("T".equals(anNcType.getActivateNca()) && !"T".equals(anNcType.getMoveCcaToCls()))
                        done = processToWaitingCorrectiveAction(nonconformance);
                    break;
                case WPD:
                    if ("T".equals(anNcType.getActivatePre()))
                        done = processToWaitingPreDisposition(nonconformance);
                    break;
                case WD:
                    if ("T".equals(anNcType.getActivateDis()))
                        done = processToWaitingDisposition(nonconformance, responseDTO);
                    break;
                case WA:
                    //Processing out of WD, update rework at hold values.
                    setNCReworkHoldValues(anNcType.getActivateOutboundWorkflow(), nonconformance);
                    
                    if ("T".equals(anNcType.getActivateApp()))
                        done = processToWaitingApproval(nonconformance, responseDTO);
                    break;
                case WCA2:
                    if ("T".equals(anNcType.getActivateNca()) && "T".equals(anNcType.getMoveCcaToCls()))
                        done = true;
                    break;
                case WCL:
                    prepareNCLineDispositionDetailsToMoveToClose(nonconformance.getNcsn(),
                        nonconformance.getWhoModified(), nonconformance.getBusinessUnit(), 
                        nonconformance.getNcQtyNc(), anNcType.getActivateCls(), 
                        anNcType.getAutoAllocateSnAtWcl(), nonconformance.getNcSerials(), 
                        nonconformance.getNcLotControlled(),
                        anNcType.getActivateDispositionManager());
                    if ("T".equals(anNcType.getActivateCls()))
                        done = processToWaitingClose(nonconformance, responseDTO);
                    break;
                case CLS:
                    nonconformance = processToClosed(nonconformance, responseDTO);
                    done = true;
                    break;
                default:
                    aRequest.setMessage("Could not process to next status!");
                    return aRequest;
            }
        } while (!done);

        if (!"CLS".equals(tempStatus)){
            if (updateNonconformance(nonconformance, aRequest.getLoginId(), PropertyHelper.getAllPropertyNames(aRequest)) > -1) {
                doMrbUploadHold(nonconformance);   //JPC 12/27/15

                BeanUtils.copyProperties(nonconformance, responseDTO);
            } else {
                responseDTO.setMessage("Could not update to next status.");
            }
        }
        return responseDTO;
    }

    private Boolean processToSPR(Nonconform aNonconformance) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }

        aNonconformance.setNcStatus("SPR");

        //TODO all other tasks to get to SPR

        return true;
    }

    private Boolean processToWaitingCorrectiveAction(Nonconform aNonconformance) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }

        aNonconformance.setNcStatus("WCA");
        aNonconformance.setNcDateCca(dateUtils.getCurrentDBDate());

        //TODO all other tasks to get to WCA

        return true;
    }

    private Boolean processToWaitingPreDisposition(Nonconform aNonconformance) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }

        aNonconformance.setNcStatus("WPD");
        aNonconformance.setNcDatePre(dateUtils.getCurrentDBDate());

        //TODO all other tasks to get to WPD

        return true;
    }

    private Boolean processToWaitingDisposition(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }
        if (isNull(responseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(responseDTO, NonconformanceDTO.class));
        }

        aNonconformance.setNcStatus("WD");

        NcType ncType = setupNcType(responseDTO);

        if ("T".equals(ncType.getActivateDispositionManager())) {
            List<NcLineDTO> nclines = responseDTO.getNcline();

            for (NcLineDTO ncline: nclines) {
                Long ncsn = aNonconformance.getNcsn();
                String ncLetter = ncline.getNcLetter();
                String ncLine = ncline.getNcLetter();
                String businessUnit = aNonconformance.getBusinessUnit();
                String actionComplete = "F";
                String inspectionComplete = "F";
                Long revision = 0L;
                Long attachmentGrpActionNeeded = 0L;
                Long attachmentGrpActionTaken = 0L;
                String whoModified = aNonconformance.getWhoModified();
                nonconformanceDispositionManagerDAO.insertDispositionManager(ncsn, ncLetter, ncLine, businessUnit, actionComplete, inspectionComplete, revision, attachmentGrpActionNeeded, attachmentGrpActionTaken, whoModified, null, null, null);
            }
        }

        return true;
    }

    private Boolean processToWaitingApproval(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }
        Boolean response = true;
        NcType anNcType = setupNcType(responseDTO);

        NcApprovalResultListDTO ncApprovalResultListDTO = nonconformanceDAO.getNcApprovals(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit(), anNcType.getTypeCode(), "T".equals(anNcType.getEnableApprovalRelation()));
        if (ncApprovalResultListDTO.getNcApprovalResultList().isEmpty() & "T".equals(anNcType.getBypassStatusWa())){
            response = false;
        } else {
            responseDTO.setMessage("Processing to status WA is not supported.  Processing has been canceled.");
        }

        aNonconformance.setNcStatus("WD");
        return response;
    }

    private Boolean processToWaitingClose(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }
        if (isNull(responseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(responseDTO, NonconformanceDTO.class));
        }

        aNonconformance.setNcStatus("WCL");

        NcType ncType = setupNcType(responseDTO);

//        if ("T".equals(ncType.getActivateDispositionManager())) {
//            List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.getDispositionManager(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
//
//            for (NcDispManager dispManager: dispositionManager) {
//                long ncsn = dispManager.getNcsn();
//                String ncLetter = dispManager.getNcLetter();
//                long lineNumber = dispManager.getLineNumber();
//                String businessUnit = aNonconformance.getBusinessUnit();
//                String whoModified = aNonconformance.getWhoModified();
//                long ncLetterOrd = nonconformanceDispositionManagerDAO.getNcLetterOrd(ncsn, ncLetter, lineNumber, businessUnit);
//
//                nonconformanceDispositionManagerDAO.insertNcLineCls(ncsn, ncLetter, lineNumber, businessUnit, whoModified, ncLetterOrd);
//            }
//        }

        return true;
    }

    private Nonconform processToClosed(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aNonconformance.getBusinessUnit());
        NcType anNcType = setupNcType(responseDTO);

        NonconformProcessToCloseRequestDTO nonconformProcessToCloseRequestDTO = new NonconformProcessToCloseRequestDTO();
        nonconformProcessToCloseRequestDTO.setNcLineClsPk(null);
        nonconformProcessToCloseRequestDTO.setNcsn(aNonconformance.getNcsn());
        nonconformProcessToCloseRequestDTO.setBusinessUnit(aNonconformance.getBusinessUnit());
        nonconformProcessToCloseRequestDTO.setMasterBusinessUnit(gBusinessUnit.getParentBu());
        nonconformProcessToCloseRequestDTO.setClosureText("");
        nonconformProcessToCloseRequestDTO.setIsTextRevised("F");
        nonconformProcessToCloseRequestDTO.setLoginId(responseDTO.getLoginId());
        nonconformProcessToCloseRequestDTO.setRevision(aNonconformance.getRevision());
        nonconformProcessToCloseRequestDTO.setCloseMtsn(null);
        nonconformProcessToCloseRequestDTO.setAttachmentGrp(new Long(0));
        nonconformProcessToCloseRequestDTO.setNcStatus("CLS");
        nonconformProcessToCloseRequestDTO.setNotifyAuthorWhenCls(anNcType.getNotifyAuthorWhenCls());
        nonconformProcessToCloseRequestDTO.setNcWhoResp(aNonconformance.getNcWhoResp());
        nonconformProcessToCloseRequestDTO.setNcInspector(aNonconformance.getNcInspector());

        NonconformProcessToCloseResponseDTO nonconformProcessToCloseResponseDTO = nonconformanceClosureService.processToClose(nonconformProcessToCloseRequestDTO);
        if (!"T".equals(nonconformProcessToCloseResponseDTO.getSuccess())){
            responseDTO.setMessage(nonconformProcessToCloseResponseDTO.getErrorMessage());
        }

        aNonconformance.setNcStatus("CLS");

        //TODO all other tasks to get to CLS such as updating NCLINE_CLS table
        return aNonconformance;
    }

    private void createNcEmail(Nonconform aNonconformance, String loginId) throws Exception{
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }

        String customEmailValue = "";

        if (!isNullorEmpty(aNonconformance.getNcPn())) {
            customEmailValue = " Part Number: " + aNonconformance.getNcPn();
        }

        if (!isNullorEmpty(aNonconformance.getWorkOrder())) {
            customEmailValue = " Work Order: " + aNonconformance.getWorkOrder();
        }

        if (!isNullorEmpty(aNonconformance.getNcPo())) {
            customEmailValue = " PO Number: " + aNonconformance.getNcPo();
        }

        if (aNonconformance.getNcLn() != null && aNonconformance.getNcLn() != 0) {
            customEmailValue = " PO Line: " + aNonconformance.getNcLn();
        }

        if (!isNullorEmpty(aNonconformance.getNcSupplier())) {
            customEmailValue = " Supplier: " + aNonconformance.getNcSupplier();
        }

        if (!isNullorEmpty(aNonconformance.getCustomerNumber())) {
            customEmailValue = " Customer: " + aNonconformance.getCustomerNumber();
        }

        emailService.createEmailRecord(aNonconformance.getNcnumber(), "NC", aNonconformance.getNcWhoResp(), aNonconformance.getNcStatus(),
                                        loginId, aNonconformance.getBusinessUnit(), null, null, customEmailValue, aNonconformance.getNcsn(),
                                        0, aNonconformance.getNcQtyNc(), null, null, null, false, false);

    }

    public void doMrbUpdloadCreate(Nonconform aNonconformance) throws Exception {
        doMrbUpload(aNonconformance, "N", "F");
    }

    public void doMrbUploadClose(Nonconform aNonconformance) throws Exception {
        doMrbUpload(aNonconformance, "C", "C");
    }

    public void doMrbUpload(Nonconform aNonconformance, String outboundType, String holdStatus) throws Exception {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aNonconformance.getBusinessUnit());

        if (isNull(gBusinessUnit)) {
            return;
        }

        boolean outboundActivated = (gBusinessUnit.getActivateOutboundNc().equals("T") && !isNullorEmpty(aNonconformance.getWorkOrder()));
        String outboundNcType = gBusinessUnit.getNcTransType();
        String masterBusinessUnit = gBusinessUnit.getParentBu();
        if (outboundActivated && (outboundNcType.equals(outboundType) || outboundNcType.equals("B"))) { //lgh 12/15/2015: "B" indicates both at create and close.
            nonconformanceDAO.mrbUpload(aNonconformance, holdStatus, masterBusinessUnit);
        }
    }

    //Place the Hold At ("H") when processing from "NEW" to next status "WD".
    public void doMrbUploadHold(Nonconform aNonconformance) throws Exception {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }

        NcType ncType = ncTypeDAO.getNcType(aNonconformance.getNcType(), aNonconformance.getNcTypeRev(), aNonconformance.getBusinessUnit());

        if (isNull(ncType)) {
            return;
        }

        if (ncType.getEnableNcHold().equals("T")){
            nonconformanceDAO.mrbUpload(aNonconformance, "H", "");   //NO MBU needed for this status of WD.
        }
    }

    private NcType setupNcType(NonconformanceDTO aRequest) {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        NcType ncType = aRequest.getNcTypeObject();

        if (isNull(ncType)) {
            logger.debug("Nonconformance Request for Setting UP NC type is : " + aRequest);
            ncType = ncTypeDAO.getNcType(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
            aRequest.setNcTypeObject(ncType);
            aRequest.setNcTypeRev(ncType.getTypeRev());
        }

        return ncType;
    }

    private NcPwadmin setupNcPwadmin(NonconformanceDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        NcPwadmin ncPwadmin = aRequest.getNcPwadminObject();

        if (isNull(ncPwadmin)) {
            List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(aRequest.getLoginId(), aRequest.getBusinessUnit());

            ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
            aRequest.setNcPwadminObject(ncPwadmin);
        }

        return ncPwadmin;
    }

    private Nonconform constructNonconformRecordFromDTO(NonconformanceDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceDTO.class));
        }

        Nonconform nonconformance = new Nonconform();

        BeanUtils.copyProperties(aRequest, nonconformance, PropertyHelper.getNullPropertyNames(aRequest));

        nonconformance.setNcSerials(booleanToSimpleString(aRequest.isSeralized()));

        nonconformance.setDateModified(dateUtils.getCurrentDBDate());
        nonconformance.setStepOrder(Long.valueOf(aRequest.getStepOrder()));  //String to long.
        nonconformance.setStepOrderSub(Long.valueOf(aRequest.getStepOrderSub()));

        nonconformance.setRevision(aRequest.getRevision() + 1);
        aRequest.setRevision(nonconformance.getRevision());

        if (isNullorEmpty(aRequest.getModLinkFrom())) {
            nonconformance.setOriginatingWorkOrder(aRequest.getWorkOrder());
        }

        BigDecimal cost = BigDecimal.valueOf(0);

        if(aRequest.getNcPnCost() != null && aRequest.getNcQtyNc() != null) {
            cost = aRequest.getNcPnCost().multiply(aRequest.getNcQtyNc());
        }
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

    private String validateNonconformanceData(Nonconform aNonconformance, NcType aType) {
        if (isNull(aNonconformance)){
            throw new IllegalArgumentException(DebugUtility.objToString(aNonconformance, Nonconform.class));
        }
        if (isNull(aType)){
            throw new IllegalArgumentException(DebugUtility.objToString(aType, NcType.class));
        }

        ResultAndMessage resultPair;
        boolean pass = true;
        String tempMessage = "";

        //Validate part number
        ValidationType validation = ValidationType.fromString(aType.getPnValidate());
        resultPair = validationService.validatePart(aNonconformance.getNcPn(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        //Validate factory code
        validation = ValidationType.fromString(aType.getFactryCdValidate());
        resultPair = validationService.validateFactory(aNonconformance.getNcFactoryCode(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        //mob 3/29/16 #32187: Validate location code, program code, part criticality, and work center
        validation = ValidationType.fromString(aType.getLocationValidate());
        resultPair = validationService.validateLocation(aNonconformance.getNcLocation(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        validation = ValidationType.fromString(aType.getProgramValidate());
        resultPair = validationService.validateProgram(aNonconformance.getNcProgramcode(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        validation = ValidationType.fromString(aType.getPartCriticalityValidate());
        resultPair = validationService.validatePartCriticality(aNonconformance.getNcPartCriticality(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        validation = ValidationType.fromString(aType.getWcValidate());
        resultPair = validationService.validateWorkCenter(aNonconformance.getWorkCenter(), aNonconformance.getBusinessUnit(), validation);
        pass = resultPair.isSuccessful && pass;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        if (!pass) {
           tempMessage = "Record not saved due to the following validation problems: "
                   + System.lineSeparator() + tempMessage;
        }

        return tempMessage.trim();
    }

    private void saveTraceableElements(NonconformanceDTO req) throws Exception {
        if (isNull(req.getNcline())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getNcline(), List.class));
        }
        if (isNull(req.getSerialMaster())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialMaster(), List.class));
        }
        if (isNull(req.getSerialCreate())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialCreate(), List.class));
        }

        for (TraceableElementDTO element : req.getSerialMaster()) {
            boolean isNew = false;
            NcSerialMaster serialRecord = nonconformanceDAO.getNcSerialMaster(element.getTransactSn(), element.getBusinessUnit());

            if (isNull(serialRecord)) {
                serialRecord = new NcSerialMaster();
                isNew = true;
            }
            serialRecord.setBusinessUnit(element.getBusinessUnit());
            serialRecord.setNcsn(req.getNcsn());
            serialRecord.setModLinkFrom(element.getModLinkFrom());
            serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
            serialRecord.setSn(element.getSerialNumber());
            serialRecord.setLotCode(element.getLotCode());
            serialRecord.setQuantity(element.getQuantity());

            if (isNew) {
                nonconformanceDAO.saveNcSerialMaster(serialRecord);
            } else {
                nonconformanceDAO.updateNcSerialMaster(serialRecord);
            }

            BeanUtils.copyProperties(serialRecord, element, PropertyHelper.getNullPropertyNames(serialRecord));
            element.setTransactSn(serialRecord.getNcTransactSn());
        }
        if (req.isSeralized()) {
            serializedNcSerialCreate(req);
        } else if (req.isLotControlled()) {
            lotControlledNcSerialCreate(req);
        }

    }

    private void serializedNcSerialCreate(NonconformanceDTO req) throws Exception {
        if (isNull(req.getNcline())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getNcline(), List.class));
        }
        if (isNull(req.getSerialMaster())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialMaster(), List.class));
        }
        if (isNull(req.getSerialCreate())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialCreate(), List.class));
        }

        Map<String, TraceableElementDTO> serialMasters = new HashMap();
        Map<String, NcSerialCreateDTO> serialCreates = new HashMap();

        req.getSerialMaster().forEach((element) -> {
            serialMasters.put(element.getSerialNumber(), element);
        });

        req.getSerialCreate().forEach((record) -> {
            serialCreates.put(record.getSerialNumber() + "^" + record.getNcLetter(), record);
        });

        for (NcLineDTO ncline: req.getNcline()) {
            for (String sn: ncline.getSerials()) {
                boolean isNew = false;
                TraceableElementDTO element = serialMasters.get(sn);
                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(req.getNcsn(), ncline.getNcLetter(), element.getTransactSn(), element.getBusinessUnit());

                if (isNull(record)) {
                    record = new NcSerialCreate();
                    isNew = true;
                }

                NcSerialCreateDTO createDTO = serialCreates.get(sn + "^" + ncline.getNcLetter());
                record.setBusinessUnit(element.getBusinessUnit());
                record.setNcsn(req.getNcsn());
                record.setNcTransactSn(element.getTransactSn());
                record.setQuantity(element.getQuantity());
                record.setNcLetter(ncline.getNcLetter());

                if (isNew) {
                    nonconformanceDAO.saveNcSerialCreate(record);
                } else {
                    nonconformanceDAO.updateNcSerialCreate(record);
                }

                BeanUtils.copyProperties(record, createDTO, PropertyHelper.getNullPropertyNames(record));
                serialCreates.put(createDTO.getSerialNumber() + "^" + createDTO.getNcLetter(), createDTO); //add to map so we don't accidentally delete below
            }
        }

        //serial_create deletes
        List<NcSerialCreate> existingSerialCreates = nonconformanceDAO.getNcSerialCreates(req.getNcsn(), req.getBusinessUnit());

        for (NcSerialCreate record : existingSerialCreates) {
            NcSerialCreateDTO createDTO = null;
            NcSerialMaster master = nonconformanceDAO.getNcSerialMaster(record.getNcTransactSn(), req.getBusinessUnit());

            if (nonNull(master)) {
                createDTO = serialCreates.get(master.getSn() + "^" + record.getNcLetter());

                //since the record is not in our serialCreates map from the client, but is in the database, delete it.
                if (isNull(createDTO)) {
                    nonconformanceDAO.deleteNcSerialCreate(record);
                }
            }
        }
    }
    
    private void lotControlledNcSerialCreate(NonconformanceDTO req) throws Exception {
        if (isNull(req.getNcline())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getNcline(), List.class));
        }
        if (isNull(req.getSerialMaster())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialMaster(), List.class));
        }
        if (isNull(req.getSerialCreate())){
            throw new IllegalArgumentException(DebugUtility.objToString(req.getSerialCreate(), List.class));
        }

        Map<String, NcSerialCreateDTO> serialCreates = new HashMap();

        req.getSerialCreate().forEach((record) -> {
            serialCreates.put(record.getNcLetter(), record);
        });

        for (NcLineDTO ncline: req.getNcline()) {
            boolean isNew = false;
            TraceableElementDTO element = req.getSerialMaster().get(0);  //There's going to be only one record for lot controlled
            if (!isNull(element)) {
                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(req.getNcsn(), ncline.getNcLetter(), element.getTransactSn(), element.getBusinessUnit());

                if (isNull(record)) {
                    record = new NcSerialCreate();
                    isNew = true;
                }

                NcSerialCreateDTO createDTO = serialCreates.get(ncline.getNcLetter());
                record.setBusinessUnit(element.getBusinessUnit());
                record.setNcsn(req.getNcsn());
                record.setNcTransactSn(element.getTransactSn());
                record.setQuantity(element.getQuantity());
                record.setNcLetter(ncline.getNcLetter());

                if (isNew) {
                    nonconformanceDAO.saveNcSerialCreate(record);
                } else {
                    nonconformanceDAO.updateNcSerialCreate(record);
                }

                BeanUtils.copyProperties(record, createDTO, PropertyHelper.getNullPropertyNames(record));
                serialCreates.put(createDTO.getNcLetter(), createDTO); //add to map so we don't accidentally delete below
            }
        }

        //serial_create deletes
        List<NcSerialCreate> existingSerialCreates = nonconformanceDAO.getNcSerialCreates(req.getNcsn(), req.getBusinessUnit());

        for (NcSerialCreate record : existingSerialCreates) {
            NcSerialCreateDTO createDTO = null;
            NcSerialMaster master = nonconformanceDAO.getNcSerialMaster(record.getNcTransactSn(), req.getBusinessUnit());

            if (nonNull(master)) {
                createDTO = serialCreates.get(record.getNcLetter());

                //since the record is not in our serialCreates map from the client, but is in the database, delete it.
                if (isNull(createDTO)) {
                    nonconformanceDAO.deleteNcSerialCreate(record);
                }
            }
        }
    }
    
    private List<NcLineDTO> saveNcLines(List<NcLineDTO> dtos, long aNcsn, String loginId, String businessUnit) throws Exception {
        if (isNull(dtos)){
            throw new IllegalArgumentException(DebugUtility.objToString(dtos, List.class));
        }

        //JPC 4/5/16 ID#32239 Check for deleted NC Lines
        //Get list of all NC Lines
        //Loop though and compare with dtos.
        //Any nclines not in dtos will get deleted.
        List<Ncline> ncLines = nonconformanceDAO.getNclines(aNcsn, businessUnit);
        ncLines.forEach((ncl) -> {
            boolean found = false;
            for(int i = 0; i < dtos.size() && !found; i++) {
                found = dtos.get(i).getNcLetter().equals(ncl.getNcLetter());
            }
            if (!found) {
                nonconformanceDAO.deleteNcLetter(ncl);
            }
        });

        for (NcLineDTO dto: dtos) {
            Ncline ncline = null;
            Ncline fetchedNcline = null;
            dto.setNcsn(aNcsn);
            //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            boolean found = false;
            for(int i = 0; i < ncLines.size() && !found; i++) {
                if (ncLines.get(i).getNcLetter().equals(dto.getNcLetter())) {
                    fetchedNcline = ncLines.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedNcline);
            boolean canSave = false;

            Ncline updatesNcline = new Ncline();
            BeanUtils.copyProperties(dto, updatesNcline, PropertyHelper.getNullPropertyNames(dto));

            updatesNcline.setLineQty(dto.getLineQty());   //dto.getDefectQty()

            //lgh: for a new record, set the defaults since we aren't passing them in yet.
            updatesNcline.setPopupComplete("F");
            updatesNcline.setIsPopupRevised("F");
            updatesNcline.setIsAttachmentRevised("F");
            updatesNcline.setDetailTaskPlanReq("F");
            updatesNcline.setIsLetterDeleted("F");
            updatesNcline.setAttachmentGrpInvestigation(0);
            updatesNcline.setIsInvestAttachmentRevised("F");
            updatesNcline.setIsInvestTextRevised("F");
            updatesNcline.setInvestigationMtsn(0L);
            updatesNcline.setLoginid(loginId);  //mob 4/2/16 #32258

            String[] excludedProperties = {"nclinePk", "popupComplete", "isPopupRevised", "isAttachmentRevised",
                                            "detailTaskPlanReq", "isLetterDeleted", "attachmentGrpInvestigation",
                                            "isInvestAttachmentRevised", "isInvestTextRevised", "investigationMtsn",
                                            "revision", "ndate"};

            if (isNew) {
                canSave = true;
                ncline = updatesNcline;
            } else {
                updatesNcline.setRevision(fetchedNcline.getRevision());
                canSave = PropertyHelper.isModified(fetchedNcline, updatesNcline, true, PropertyHelper.getAllPropertyNames(dto)) || ("T".equalsIgnoreCase(dto.getIsTextRevised()));
                ncline = fetchedNcline;
            }

            if (!canSave) {
                continue;
            }

            ncline.setNdate(dateUtils.getCurrentDBDate());
            String ncDescription = StringHelper.isNullorEmpty(dto.getDescription())? "" : covertHTMLToRTF(dto.getDescription());
            if (isNew) {
                ncline.setRevision(1);
                nonconformanceDAO.saveNcLine(ncline, ncDescription, "");
            } else {
                excludedProperties = (String[]) ArrayUtils.addAll(excludedProperties, PropertyHelper.getNullPropertyNames(updatesNcline));
                BeanUtils.copyProperties(updatesNcline, ncline, excludedProperties);
                ncline.setRevision(ncline.getRevision() + 1);
                nonconformanceDAO.updateNcLine(ncline, ncDescription, "");
            }

            BeanUtils.copyProperties(ncline, dto, PropertyHelper.getNullPropertyNames(ncline));
        }

        return dtos;
    }

    public String covertHTMLToRTF(String ncDescription) throws InvalidParameterException, IOException{
        
        try{
            OutputStream os = new ByteArrayOutputStream();  
            PD4ML pd4ml = new PD4ML();  
            logger.debug("Input HTML or RTF TEXT: " + ncDescription);
            // Force generate RTF instead of PDF  
            pd4ml.outputFormat(PD4Constants.RTF);
            byte[] bytes = ncDescription.getBytes(StandardCharsets.UTF_8);
            ByteArrayInputStream bais = new ByteArrayInputStream(bytes);
            InputStreamReader isr = new InputStreamReader(bais);
            pd4ml.render(isr, os);
            ncDescription = os.toString();
            logger.debug("Converted RTF TEXT: " + ncDescription);
        }catch(Exception e){
            logger.error("Unexcepted exception while attempting to convert HTML to RTF for input text :"+ncDescription +"\n"+e.getMessage(), e);
        }
        
        return ncDescription;
    }
    
    private String getNcSummary(String workOrder, String operationCode, String stepOrder, String partNumber) {
        return "W/O: " + workOrder
                + "  Operation Code: " + operationCode
                + "  Operation: " + stepOrder
                + "  Part Number: " + partNumber;
    }

    private void prependSummaryToNcLineDescription(List<NcLineDTO> ncLineDTOs, String aSummary) {
        if (isNull(ncLineDTOs)){
            throw new IllegalArgumentException(DebugUtility.objToString(ncLineDTOs, List.class));
        }

        String tempDescription;
        String nl = System.lineSeparator();

        for (NcLineDTO line : ncLineDTOs) {
            tempDescription = "";

            if (line.getNcLetter().equals("A") && !isNullorEmpty(aSummary)) {
                tempDescription = aSummary + nl + nl;
            }

            tempDescription += line.getDescription();

            line.setDescription(tempDescription);
        }

    }
    //mwi 6/6/2016 #31965 - added currentLineLetter and currentLines
    private List<NcLineDTO> getNcLines(List<DefectDTO> defects, String aBusinessUnit, String currentLineLetter) {
        if (isNull(defects)){
            throw new IllegalArgumentException(DebugUtility.objToString(defects, List.class));
        }
        List<NcLineDTO> nclines = new ArrayList();

        String ncLetter = "";
        //mwi 6/6/2016 #31965 - if we have existing NC lines, set the ncLetter equal to the existing NC line letter
        if(!isNullorEmpty(currentLineLetter)){
            ncLetter = currentLineLetter;
        }
        String nl = System.lineSeparator();
        String tempDescription;

        for (DefectDTO defect: defects) {
            NcLineDTO ncline = new NcLineDTO();
            tempDescription = "";
            ncLetter = StringHelper.IncRevLetter(ncLetter);

            ncline.setDefectCode(defect.getDefectCode());

            if (!isNullorEmpty(defect.getInstructions())) {
                tempDescription += defect.getInstructions() + nl + nl;
            }

            if (!isNullorEmpty(defect.getRemarks())) {
                tempDescription += defect.getRemarks() + nl + nl;
            }

            if (!isNullorEmpty(defect.getMeasurementText())) {
                tempDescription += defect.getMeasurementText();
            }

            ncline.setDescription(tempDescription);
            ncline.setLoginid(defect.getLoginId());
            ncline.setBusinessUnit(aBusinessUnit);
            ncline.setNcLetter(ncLetter);
            ncline.setDefectQty(defect.getFailQty());
            if (defect.getSerials().size() > 0) {
                ncline.setLineQty(BigDecimal.valueOf(defect.getSerials().size()));
            } else {
                ncline.setLineQty(defect.getFailQty());
            }
            ncline.setSerials(defect.getSerials());
            ncline.setDefectLocation(defect.getDefectLocation());
            ncline.setModLinkFrom(defect.getModLinkFrom());
            ncline.setModLinkSn(defect.getModLinkSn());
            ncline.setDispPn(defect.getComponentPart());
            ncline.setDispPnSn(defect.getComponentSerial());
            ncline.setReferenceDesignator(defect.getRefDesignator());
            nclines.add(ncline);
        }

        return nclines;
    }

    private List<NcSerialCreateDTO> getSerialCreateRecords(List<NcLineDTO> nclines, List<TraceableElementDTO> elements) throws Exception {
        if (isNull(nclines)){
            throw new IllegalArgumentException(DebugUtility.objToString(nclines, List.class));
        }
        if (isNull(elements)){
            throw new IllegalArgumentException(DebugUtility.objToString(elements, List.class));
        }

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

    private List<NcSerialCreateDTO> getLotCreateRecords(List<NcLineDTO> nclines, List<TraceableElementDTO> elements) throws Exception {
        if (isNull(nclines)){
            throw new IllegalArgumentException(DebugUtility.objToString(nclines, List.class));
        }
        if (isNull(elements)){
            throw new IllegalArgumentException(DebugUtility.objToString(elements, List.class));
        }

        List<NcSerialCreateDTO> createRecords = new ArrayList();
        
        for (NcLineDTO ncline : nclines) {
            NcSerialCreateDTO record = new NcSerialCreateDTO();
            TraceableElementDTO element = elements.get(0);  //thre's going to be only one record for lot controlled!
            if (!isNull(element)) {
                record.setBusinessUnit(element.getBusinessUnit());
                record.setLotCode(element.getLotCode());
                record.setQuantity(element.getQuantity());
                record.setNcTransactSn(element.getTransactSn());
                record.setNcLetter(ncline.getNcLetter());
                createRecords.add(record);
            }
        }
        return createRecords;
    }

    public NcType getNcType(NcTypeRequestDTO aRequest) {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NcTypeRequestDTO.class));
        }

        return ncTypeDAO.getNcType(aRequest.getTypeCode(), aRequest.getTypeRev(), aRequest.getBusinessUnit());
    }

    public List<DefectCodeResponseDTO> getNcDefectCodes(NcTypeRequestDTO aRequest) {
        if (isNull(aRequest)) {
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NcTypeRequestDTO.class));
        }

        String parentBusinessUnit = userService.getParentBusinessUnit(aRequest.getBusinessUnit());
        List<GDefectCodes> defectCodes = defectCodesDAO.getDefectCodesNC(
                aRequest.getTypeCode(), 
                aRequest.getDefectLocation(),
                aRequest.getUseDefToTypRel(),
                aRequest.getUseDefectLocRel(),
                aRequest.getBusinessUnit(), 
                parentBusinessUnit);

        List<DefectCodeResponseDTO> response = new ArrayList();
        for (GDefectCodes defectCode : defectCodes) {
            DefectCodeResponseDTO dto = new DefectCodeResponseDTO();
            BeanUtils.copyProperties(defectCode, dto, PropertyHelper.getNullPropertyNames(defectCode));
            response.add(dto);
        }
        
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof DefectCodeResponseDTO) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof DefectCodeResponseDTO) : "Unsupported Comparison";
                DefectCodeResponseDTO obj1 = (DefectCodeResponseDTO) o1;
                DefectCodeResponseDTO obj2 = (DefectCodeResponseDTO) o2;
                return obj1.getDefectCodes().compareTo(obj2.getDefectCodes());
            }
        });
        return response;
    }

    public List<DispositionCodeResponseDTO> getNcDispositionCodes(SimpleCodeRequestDTO aRequest) {
       if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, SimpleCodeRequestDTO.class));
        }

       List<DispositionCodeResponseDTO> response = new ArrayList();

       String parentBusinessUnit = userService.getParentBusinessUnit(aRequest.getBusinessUnit());

       List<GDispCodes> dispositionCodes = dispositionCodesDAO.getDispositionCodes(aRequest.getBusinessUnit(), parentBusinessUnit, aRequest.getUseRelation(), aRequest.getTypeCode());

       for (GDispCodes dispositionCode: dispositionCodes) {
           DispositionCodeResponseDTO dto = new DispositionCodeResponseDTO();
           BeanUtils.copyProperties(dispositionCode, dto, PropertyHelper.getNullPropertyNames(dispositionCode));
           response.add(dto);
       }
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof DispositionCodeResponseDTO) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof DispositionCodeResponseDTO) : "Unsupported Comparison";
                DispositionCodeResponseDTO obj1 = (DispositionCodeResponseDTO) o1;
                DispositionCodeResponseDTO obj2 = (DispositionCodeResponseDTO) o2;
                return obj1.getDisCode().compareTo(obj2.getDisCode());
            }
        });
        return response;
    }

    public List<DefectLocationResponseDTO> getNcDefectLocations(SimpleCodeRequestDTO aRequest) {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, SimpleCodeRequestDTO.class));
        }

        List<DefectLocationResponseDTO> response = new ArrayList();

        String parentBusinessUnit = userService.getParentBusinessUnit(aRequest.getBusinessUnit());

        List<GDefectLocation> defectLocations = defectLocationDAO.getDefectLocations("NC", aRequest.getBusinessUnit(), parentBusinessUnit);

        for (GDefectLocation defectLocation: defectLocations) {
           DefectLocationResponseDTO dto = new DefectLocationResponseDTO();
           dto.setDefectLocation(defectLocation.getDefectLocation());
           dto.setDefLocDesc(defectLocation.getDefectLocDesc());
           //BeanUtils.copyProperties(defectLocation, dto, PropertyHelper.getNullPropertyNames(defectLocation));
           response.add(dto);
       }
        
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof DefectLocationResponseDTO) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof DefectLocationResponseDTO) : "Unsupported Comparison";
                DefectLocationResponseDTO obj1 = (DefectLocationResponseDTO) o1;
                DefectLocationResponseDTO obj2 = (DefectLocationResponseDTO) o2;
                return obj1.getDefectLocation().compareTo(obj2.getDefectLocation());
            }
        });

        return response;
    }
    //mwi 6/6/2016 #31965 - created method
    public boolean reverseNonconformance(NonconformanceGetRequestDTO params) throws Exception {
        if (isNull(params)){
            throw new IllegalArgumentException(DebugUtility.objToString(params, NonconformanceGetRequestDTO.class));
        }

        String businessUnit = params.getBusinessUnit();
        String ncNumber = params.getncnumber();
        //mwi 6/6/2016 #31965 - get the current nonconformance and update the values to for moving it back to status NEW
        Nonconform fetched = nonconformanceDAO.getNonconformance(ncNumber, businessUnit);

        String previousStatus = fetched.getNcStatus();

        String newNcRev = StringHelper.IncRevLetter(fetched.getNcRev());

        fetched.setNcStatus("NEW");
        fetched.setNcRev(newNcRev);
        fetched.setNcWhoResp(params.getLoginId());
        fetched.setNcDeptResp(userDAO.getDeptForUser(businessUnit, params.getLoginId()));
        fetched.setReworkOperationCode(null);
        fetched.setReworkStepOrder(null);
        fetched.setReworkStepOrderSub(null);
        fetched.setHoldOperationCode(null);
        fetched.setHoldStepOrder(null);
        fetched.setHoldStepOrderSub(null);
        fetched.setNcDateCls(null);
        fetched.setNcDateAppr(null);
        fetched.setNcDateDis(null);
        fetched.setNcDateCca(null);
        fetched.setNcDatePre(null);

        nonconformanceDAO.updateNonconformance(fetched);
        //mwi 6/6/2016 #31965 - write out the G_HOST_TRANS records
        doMrbUploadHold(fetched);
        //mwi 6/6/2016 #31965 - update the NC Aging data
        agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                null, params.getLoginId(), fetched.getBusinessUnit());

        NcType ncType = ncTypeDAO.getNcType(fetched.getNcType(), fetched.getNcTypeRev(), fetched.getBusinessUnit());
        //mwi 6/6/2016 #31965 - update the NC Escalation data
        setNCEscalationInfo(ncType, fetched);

        return true;
    }
    //mwi 6/6/2016 #31965 - created method
    public boolean appendToNonconformance(NonconformanceLinkedCreateRequestDTO params) throws Exception {
        if (isNull(params)){
            throw new IllegalArgumentException(DebugUtility.objToString(params, NonconformanceLinkedCreateRequestDTO.class));
        }

        String businessUnit = params.getBusinessUnit();
        String ncNumber = params.getNcnumber();
        NonconformanceDTO ncResponse = new NonconformanceDTO();

        //mwi 6/6/2016 #31965 - get the current nonconformance, current NC Line data, and the highest line letter on the NC
        Nonconform fetched = nonconformanceDAO.getNonconformance(ncNumber, businessUnit);
        List<NcLineDTO> nclines = getNclineDTOs(fetched.getNcsn(), fetched.getBusinessUnit());
        String currentLineLetter = nonconformanceDAO.getCurrentLineLetter(fetched.getNcsn(), fetched.getBusinessUnit());
        List<NcLineDTO> newNcLines = getNcLines(params.getDefects(), businessUnit, currentLineLetter);
        nclines.addAll(newNcLines);
        ncResponse.setNcline(nclines);
        //mwi 6/6/2016 #31965 - create and save the NC Line data
        saveNcLines(ncResponse.getNcline(), fetched.getNcsn(), params.getLoginId(), businessUnit);

        if("T".equals(fetched.getNcSerials())){
            //#34018 Create new serialMaster and persist the serialCreate records to the database.
            appendTraceableElements(newNcLines, params.getTraceableElements(), fetched.getNcsn());
            //update the NC Qty for serialized records
            if (params.isSeralized()) {
                BigDecimal ncQty = new BigDecimal(nonconformanceDAO.getNcSerialMasterCount(fetched.getNcsn(), businessUnit));
                fetched.setNcQtyNc(ncQty);
            }
        }

        //mwi 6/6/2016 #31965 - update the IP Transact and IP Result data - for serialized records
        ncResponse.setNcsn(fetched.getNcsn());
        fetched.setOperationCode(params.getOperationCode());
        fetched.setStepOrder(Long.parseLong(params.getStepOrder()));
        fetched.setStepOrderSub(Long.parseLong(params.getStepOrderSub()));
        nonconformanceDAO.updateNonconformance(fetched);
        updateIpForNewNc(ncResponse, params);

        return true;
    }

    //mwi 6/6/2016 #31965 - created method, added serialCreate generation for 34018
    private void appendTraceableElements(List<NcLineDTO> nclines, List<TraceableElementDTO> elements, long ncsn) throws Exception {
        if (isNull(elements)){
            throw new IllegalArgumentException(DebugUtility.objToString(elements, List.class));
        }

        for (TraceableElementDTO element: elements) {
            NcSerialMaster serialRecord = nonconformanceDAO.getNcSerialMaster(ncsn, element.getSerialNumber(), element.getBusinessUnit());

            if (isNull(serialRecord)) {
                serialRecord = new NcSerialMaster();
                serialRecord.setBusinessUnit(element.getBusinessUnit());
                serialRecord.setNcsn(ncsn);
                serialRecord.setModLinkFrom(element.getModLinkFrom());
                serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
                serialRecord.setSn(element.getSerialNumber());
                serialRecord.setQuantity(element.getQuantity());

                nonconformanceDAO.saveNcSerialMaster(serialRecord);
            }
            element.setTransactSn(serialRecord.getNcTransactSn());
        }

        Map<String, TraceableElementDTO> serialMasters = new HashMap();

        elements.forEach((element) -> {
            serialMasters.put(element.getSerialNumber(), element);
        });

        for (NcLineDTO ncline: nclines) {
            for (String sn: ncline.getSerials()) {
                TraceableElementDTO element = serialMasters.get(sn);
                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(ncsn, ncline.getNcLetter(), element.getTransactSn(), element.getBusinessUnit());

                if (isNull(record)) {
                    record = new NcSerialCreate();
                    record.setBusinessUnit(element.getBusinessUnit());
                    record.setNcsn(ncsn);
                    record.setNcTransactSn(element.getTransactSn());
                    record.setQuantity(element.getQuantity());
                    record.setNcLetter(ncline.getNcLetter());
                    nonconformanceDAO.saveNcSerialCreate(record);
                }
            }
        }
    }

    //jpc 6/6/2016 #31965 - new method
    public void setNCEscalationInfo(NcType ncType, Nonconform nonconform) throws SQLException {
        if (isNull(nonconform)){
            throw new IllegalArgumentException(DebugUtility.objToString(nonconform, Nonconform.class));
        }
        if (isNull(ncType)){
            throw new IllegalArgumentException(DebugUtility.objToString(ncType, NcType.class));
        }

        nonconform.setLastEscLoginid("");
        nonconform.setEscsn(null);

        Integer escDelay;

        NonconformanceStatus currStatus = NonconformanceStatus.valueOf(nonconform.getNcStatus().toUpperCase(Locale.US));

        switch (currStatus) {
            case NEW:
                if (ncType.getEscNotifyNew() > 0) {
                    escDelay = ncType.getEscNotifyNew();
                } else {
                    escDelay = ncType.getEscOverdueNew();
                }
                break;
            case SPR:
                if (ncType.getEscNotifySpr()> 0) {
                    escDelay = ncType.getEscNotifySpr();
                } else {
                    escDelay = ncType.getEscOverdueSpr();
                }
                break;
            case WCA1:
                if (ncType.getEscNotifyWca()> 0) {
                    escDelay = ncType.getEscNotifyWca();
                } else {
                    escDelay = ncType.getEscOverdueWca();
                }
                break;
            case WPD:
                if (ncType.getEscNotifyWpd()> 0) {
                    escDelay = ncType.getEscNotifyWpd();
                } else {
                    escDelay = ncType.getEscOverdueWpd();
                }
                break;
            case WD:
                if (ncType.getEscNotifyWd()> 0) {
                    escDelay = ncType.getEscNotifyWd();
                } else {
                    escDelay = ncType.getEscOverdueWd();
                }
                break;
            case WA:
                if (ncType.getEscNotifyWa()> 0) {
                    escDelay = ncType.getEscNotifyWa();
                } else {
                    escDelay = ncType.getEscOverdueWa();
                }
                break;
            case WCL:
                if (ncType.getEscNotifyWcl()> 0) {
                    escDelay = ncType.getEscNotifyWcl();
                } else {
                    escDelay = ncType.getEscOverdueWcl();
                }
                break;
            default:
                escDelay = 0;
                break;
        }

        if (escDelay > 0) {
            Date escDate = dateUtils.getCurrentDBDate();
            Date tempEscDate = nextDateInRange.getNextDateInRange(escDate, escDelay, nonconform.getBusinessUnit());
            if (tempEscDate.compareTo(escDate) == 0) {
                escDate = dateUtils.addDay(escDate, escDelay);
                nonconform.setNextEscDate(escDate);
            } else {
                nonconform.setNextEscDate(tempEscDate);
            }
        } else {
            nonconform.setNextEscDate(null);
        }
    }

    public List<NcTypeResponseDTO> getAvailableNcTypes(NcTypeRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, NcTypeRequestDTO.class));
        }

        Map<String, List<String>> allowDenyMap = request.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesCreate");

        List<NcTypeResponseDTO> response = new ArrayList();
        String businessUnit = request.getBusinessUnit();
        Long ncQty = request.getNcQty();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }

        List<NcType> results = ncTypeDAO.getAvailableNcTypes(businessUnit, ncQty, ncTypes);

        for (NcType ncTypeCode: results) {
            NcTypeResponseDTO dto = new NcTypeResponseDTO();
            dto.setNcTypeCode(ncTypeCode.getTypeCode());
            dto.setNcTypeDesc(ncTypeCode.getTypeDesc());
            response.add(dto);
        }
        
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof NcTypeResponseDTO) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof NcTypeResponseDTO) : "Unsupported Comparison";
                NcTypeResponseDTO obj1 = (NcTypeResponseDTO) o1;
                NcTypeResponseDTO obj2 = (NcTypeResponseDTO) o2;
                return obj1.getNcTypeCode().compareTo(obj2.getNcTypeCode());
            }
        });

        return response;
    }

    /**
     * This method prepares the NCLine model from disposition to move to close state.
     * The logic is to :
     *      Load records from NCLINE_D and NCLINE_CLS tables ordering by NC_LETTER_ORD, LINE_NUMBER.
     *      NCLINE_D serials (table: NC_SERIAL_DISP) are not filtered on line and letter as we
     *      move from NCLINE_D record to record.
     *      NCLINE_CLS serials (table: NC_SERIAL_CLS) are filtered by line and letter for each
     *      NCLINE_CLS record traversed.
     *
     * @param ncsn
     * @param businessUnit
     * @param currentNcQuantity
     * @param activateClsNcTypeFlag
     * @param autoAllocateSnAtWclNcTypeFlag
     * @param ncSerialsNonconformFlag
     * @param ncLotControlledNonformFlag
     * @throws java.lang.Exception
     */
    public void prepareNCLineDispositionDetailsToMoveToClose(
            long ncsn,
            String loginId,
            String businessUnit,
            BigDecimal currentNcQuantity,
            String activateClsNcTypeFlag,
            String autoAllocateSnAtWclNcTypeFlag,
            String ncSerialsNonconformFlag,
            String ncLotControlledNonformFlag,
            String activateDispositionManagerNcTypeFlag) throws Exception {

        boolean isAutoAllocateSnAtWcl = (("T").equals(autoAllocateSnAtWclNcTypeFlag));
        boolean isActivateCls = (("T").equals(activateClsNcTypeFlag));
        boolean isNCTraceable = ((("T").equals(ncSerialsNonconformFlag))
                || (("T").equals(ncLotControlledNonformFlag)));
        boolean isActivateDispositionManager = (("T").equals(activateDispositionManagerNcTypeFlag));

        List<NcLineDataDTO> ncLineDispositionsList =
                nonconformanceLineDAO.getOrderedNCLineDispositions(ncsn, businessUnit);
        List<NclineCls> ncLineClosureList =
                nonconformanceLineDAO.getOrderedNCLineClosures(ncsn, businessUnit);
        List<NcSerialDataDTO> sortedNCSerialClosures =
                nonconformanceLineDAO.getOrderedNCSerialClosures(ncsn, businessUnit);
        List<NcSerialDataDTO> sortedNCSerialDisposition =
                nonconformanceLineDAO.getOrderedNCSerialDispositions(ncsn, businessUnit);
        NcLineDataDTO ncLineDisposition = null;
        NclineCls ncLineCls = null, newNcLineCls = null;
        BigDecimal remainingQty = currentNcQuantity;
        int compareResult = 0;

        if (ncLineDispositionsList != null) {
            int numberOfNcLineDispositions = ncLineDispositionsList.size();
            for (int ncLineDIndex = 0, ncLineClsIndex = 0; ncLineDIndex < numberOfNcLineDispositions;) {
                ncLineDisposition = ncLineDispositionsList.get(ncLineDIndex);
                String ncLineDLetter = ncLineDisposition.getNcLetter() + ncLineDisposition.getLineNumber();
                String ncSerialClosureLetter = null;
                String ncLineClsLetter = null;
                List<Long> ncTransactSnList = new ArrayList<Long>();;
                int letterCompareResult = -1;
                ncLineCls = null;
                if (ncLineClosureList != null && ncLineClosureList.size() > ncLineClsIndex) {
                    ncLineCls = ncLineClosureList.get(ncLineClsIndex);
                    ncLineClsLetter = ncLineCls.getNcLetter() + ncLineCls.getLineNumber();
                    letterCompareResult = NCUtils.compareRevLetter(ncLineClsLetter, ncLineDLetter);
                }
                if (letterCompareResult < 0) {

                    /**
                     * Create new NCLine CLS records
                     */
                    newNcLineCls = new NclineCls();
                    newNcLineCls.setNcsn(ncsn);
                    newNcLineCls.setNcLetter(ncLineDisposition.getNcLetter());
                    newNcLineCls.setLineNumber(ncLineDisposition.getLineNumber());
                    newNcLineCls.setPhysicalQty(BigDecimal.ZERO);
                    newNcLineCls.setNcLetterOrd((long) NCUtils.convertNcLetterToInt(newNcLineCls.getNcLetter()));
                    newNcLineCls.setNdate(dateUtils.getCurrentDBDate());
                    newNcLineCls.setIsTextRevised("F");
                    newNcLineCls.setIsPopupRevised("F");
                    newNcLineCls.setBusinessUnit(businessUnit);
                    newNcLineCls.setPopupLnComplete("F");
                    newNcLineCls.setPopupComplete("F");
                    newNcLineCls.setAttachmentGrp(0);
                    newNcLineCls.setCloseMtsn(Long.valueOf(0));
                    newNcLineCls.setIsAttachmentRevised("F");
                    newNcLineCls.setIsLetterDeleted("F");
                    newNcLineCls.setLoginid(loginId);

                    if ((numberOfNcLineDispositions == 1) || !isActivateCls || isActivateDispositionManager) {
                        if (isAutoAllocateSnAtWcl && isNCTraceable) {
                            if (sortedNCSerialDisposition != null) {
                                for (NcSerialDataDTO ncSerialDisp : sortedNCSerialDisposition) {
                                    if (!ncTransactSnList.contains(ncSerialDisp.getNcTransactSn())) {
                                        ncTransactSnList.add(ncSerialDisp.getNcTransactSn());
                                        compareResult = remainingQty.compareTo(ncSerialDisp.getQuantity());
                                        if (compareResult == 1) {
                                            newNcLineCls.setPhysicalQty(ncSerialDisp.getQuantity());
                                            remainingQty = remainingQty.subtract(ncSerialDisp.getQuantity());
                                        } else {
                                            newNcLineCls.setPhysicalQty(remainingQty);
                                            remainingQty = BigDecimal.ZERO;
                                        }

                                        if (!newNcLineCls.getPhysicalQty().equals(BigDecimal.ZERO)) {
                                            NcSerialCls ncSerialCls = new NcSerialCls();
                                            PropertyHelper.copyProperties(ncSerialDisp, ncSerialCls);
                                            nonconformanceLineDAO.saveNcSerialCls(ncSerialCls);
                                        }
                                    }
                                }
                            }
                        } else {
                            compareResult = remainingQty.compareTo(ncLineDisposition.getLineQty());
                            if (compareResult == 1) {
                                newNcLineCls.setPhysicalQty(ncLineDisposition.getLineQty());
                                remainingQty = remainingQty.subtract(ncLineDisposition.getLineQty());                                
                            } else {
                                newNcLineCls.setPhysicalQty(remainingQty);
                                remainingQty = BigDecimal.ZERO;                                
                            }
                            
//                            //Else Set the NCLINE_CLS physical quantity to
//                            //the current NC quantity minus the sum of all lines so far.
//                            sumOfLineQuantitiesHandled = sumOfLineQuantitiesHandled.add(ncLineDisposition.getLineQty());
//                            if ((sumOfLineQuantitiesHandled.compareTo(currentNcQuantity)) > 0) {
//                                newNcLineCls.setPhysicalQty(currentNcQuantity.subtract(sumOfLineQuantitiesHandled));
//                                sumOfLineQuantitiesHandled = currentNcQuantity;
//                            } else {
//                                newNcLineCls.setPhysicalQty(ncLineDisposition.getLineQty());
//                            }
                        }
                    }
                    nonconformanceLineDAO.saveNcLineCls(newNcLineCls);
                    ncLineDIndex++;
                    ncLineClsIndex++;
                } else if (letterCompareResult > 0) {
                    ncLineClosureList.remove(ncLineClsIndex);
                    nonconformanceLineDAO.deleteNcLineCls(ncLineCls);
                } else if (letterCompareResult == 0) {
                    if (isAutoAllocateSnAtWcl && isNCTraceable) {
                        if (sortedNCSerialClosures != null) {
                            for (NcSerialDataDTO ncSerialClosure : sortedNCSerialClosures) {
                                ncSerialClosureLetter = (ncSerialClosure.getNcLetter() + ncSerialClosure.getLineNumber()).trim();
                                if (ncSerialClosureLetter.equals(ncLineClsLetter)) {
                                    ncTransactSnList.add(ncSerialClosure.getNcTransactSn());
                                }
                            }
                        }
                    }
                    ncLineDIndex++;
                    ncLineClsIndex++;
                }

                //Delete NCLINE_CLS records that have a
                //lower NC_LETTER value than the last NCLINE_D record.
                if (ncLineClosureList != null && ncLineDisposition != null) {
                    for (int i = 0; i < ncLineClosureList.size();) {
                        ncLineCls = ncLineClosureList.get(i);
                        ncLineClsLetter = ncLineCls.getNcLetter() + ncLineCls.getLineNumber();
                        letterCompareResult = NCUtils.compareRevLetter(ncLineClsLetter, ncLineDLetter);
                        if (letterCompareResult < 0) {
                            ncLineClosureList.remove(i);
                            nonconformanceLineDAO.deleteNcLineCls(ncLineCls);
                        } else {
                            i++;
                        }
                    }
                }
            }
        }
    }

    private void setNCHoldAtValues(String enableNcHold, Nonconform aNonconformance) {
        //Check NC Parameter is set.
        if ("T".equals(enableNcHold)) {
            //Populate the Hold AT values only if they are not already populated.
            if (isNull(aNonconformance.getHoldStepOrder())
                    && //Long
                    isNull(aNonconformance.getHoldStepOrderSub())
                    && //Long
                    isNullorEmpty(aNonconformance.getHoldOperationCode())) {

                aNonconformance.setHoldStepOrder(aNonconformance.getStepOrder());
                aNonconformance.setHoldStepOrderSub(aNonconformance.getStepOrderSub());
                aNonconformance.setHoldOperationCode(aNonconformance.getOperationCode());
            }
        }
    }

    private void setNCReworkHoldValues(String activateOutboundWorkflow, Nonconform aNonconformance) {
        //Check NC Parameter is set.
        if ("T".equals(activateOutboundWorkflow)) {
            //Populate the Rework Hold values only if they all are not already populated.
            if (isNull(aNonconformance.getReworkStepOrder())
                    && //Long
                    isNull(aNonconformance.getReworkStepOrderSub())
                    && //Long
                    isNullorEmpty(aNonconformance.getReworkOperationCode())) {

                //If all the Hold At values are present, then use them for the Rework Values, else use the Found at values.
                if (!isNull(aNonconformance.getHoldStepOrder())
                        && //Long
                        !isNull(aNonconformance.getHoldStepOrderSub())
                        && //Long
                        !isNullorEmpty(aNonconformance.getHoldOperationCode())) {

                    aNonconformance.setReworkStepOrder(aNonconformance.getHoldStepOrder());
                    aNonconformance.setReworkStepOrderSub(aNonconformance.getHoldStepOrderSub());
                    aNonconformance.setReworkOperationCode(aNonconformance.getHoldOperationCode());
                } else {
                    aNonconformance.setReworkStepOrder(aNonconformance.getStepOrder());
                    aNonconformance.setReworkStepOrderSub(aNonconformance.getStepOrderSub());
                    aNonconformance.setReworkOperationCode(aNonconformance.getOperationCode());
                }
            }
        }
    }
    
}
