//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ContractDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceClosureDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.TipqaNotificationsDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.dto.NCTypeDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SerialNcEntryDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformCloseSaveResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformProcessToCloseResponseDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberSaveDTO;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "NonconformanceClosureService")
@Scope("singleton")
public class NonconformanceClosureService {
    
    final static Logger logger = LogManager.getLogger(NonconformanceClosureService.class);
    //Services
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    //DAOs
    @Autowired
    private NonconformanceClosureDAO nonconformanceClosureDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    private MemosDAO memosDAO;
    
    @Autowired
    private TipqaNotificationsDAO tipquaNotificationsDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private SnProcService snProcService;
    
    @Autowired
    private DateUtils dateUtils;  
    
    @Autowired
    private AgingService agingService;
    
    @Autowired
    private InspectionService inspectionService;
        
    @Autowired
    private ToolUsageService toolUsageService;   
    
    @Autowired
    private ContractDAO contractDAO;    
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SnProcDAO snProcDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private WorkOrderService workOrderService;
    
    @Autowired 
    InspectionUtilService inspectionUtilService;
        
    public NonconformCloseResponseDTO getNonconformanceClosureInfo(NonconformCloseRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, NonconformCloseRequestDTO.class));
        }
        
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String loginId = request.getLoginId();
        String ncNumber = request.getNcNumber();
        Long ncsn = request.getNcsn();
        //DAO expects null, not empty strings:
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(loginId)) loginId = null;
        if ("".equals(ncNumber)) ncNumber = null;
        NonconformCloseResponseDTO response = new NonconformCloseResponseDTO();
        Nonconform nonconform = nonconformanceClosureDAO.getNonconformanceInfo(businessUnit, ncNumber);
        if (ncsn == null) ncsn = nonconform.getNcsn();
        pushHeaderInfoToResponse(nonconform, response);
        List<NCLetterDTO> ncLetters = nonconformanceClosureDAO.getNonconformanceLetterInfo(businessUnit, masterBusinessUnit, ncsn);
        for (NCLetterDTO ncLetter : ncLetters){
            nonconformanceClosureDAO.populateNCLetterSerials(businessUnit, ncsn, ncLetter);
        }
        response.setNcLineLetters(ncLetters);
        response.setHighestLetter(nonconformanceClosureDAO.getHighestLetter(ncLetters));
        NcType ncType = ncTypeDAO.getNcType(nonconform.getNcType(), nonconform.getNcTypeRev(), businessUnit); 
        response.setNcType(new NCTypeDTO(ncType));
        response.setSecApprGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        List<NcSerialMaster> ncSerialMasters = nonconformanceClosureDAO.getNcSerialMasters(ncsn, businessUnit);
        List<String> serialNumbers = new ArrayList();
        for (NcSerialMaster ncSerialMaster : ncSerialMasters){
            serialNumbers.add(ncSerialMaster.getSn());
        }
        response.setSerialNumbers(serialNumbers);
        NcPwadmin pwAdminSecurity = nonconformanceClosureDAO.getPWAdminSecurity(businessUnit, request.getSecurityGroups());
        response.setAllowEditKeyTaskData(pwAdminSecurity.getAllowEditKeyTaskData());
        response.setAllowTaskPlanWoSkill(pwAdminSecurity.getAllowTaskPlanWoSkill());
        response.setAllowDocumentCreation(pwAdminSecurity.getAllowDocumentCreation());
        response.setAlwReassign(pwAdminSecurity.getAlwReassign());
        response.setAllowProcWcl(pwAdminSecurity.getAllowProcWcl());
        return response;
    }
    
    public NonconformCloseSaveResponseDTO nonconformanceClosureSave(NonconformCloseSaveRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, NonconformCloseSaveRequestDTO.class));
        }
        
        long ncLineClsPk = request.getNcLineClsPk();
        long ncsn = request.getNcsn();
        String businessUnit = request.getBusinessUnit();
        String closureText = request.getClosureText();
        String isTextRevised = request.getIsTextRevised(); 
        String loginId = request.getLoginId();
        long revision = request.getRevision();
        long closeMtsn = request.getCloseMtsn();
        long attachmentGrp = request.getAttachmentGrp();
        NonconformCloseSaveResponseDTO response = new NonconformCloseSaveResponseDTO();
        //DAO expects null, not empty strings:
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(closureText)) closureText = null;
        if ("".equals(isTextRevised)) isTextRevised = null;
        if ("".equals(loginId)) loginId = null;
        if ("T".equals(isTextRevised)){
            closeMtsn = memosDAO.updateMemo("NC", closureText, businessUnit, closeMtsn);
        }
        response.setCloseMtsn(closeMtsn);
        revision++;  //JPC 4/6/16
        response.setRevision(revision);   
        Date dateRevised = dateUtils.getCurrentDBDate();  //JPC 4/6/16 
        boolean result = nonconformanceClosureDAO.updateNCLineCls(ncLineClsPk, closeMtsn, isTextRevised, revision, loginId, attachmentGrp, dateRevised);
        if (!result){
            response.setMessage("Memo failed to update.");
        }
        
        Nonconform nonconformToUpdate = nonconformanceClosureDAO.getNonconformToUpdate(businessUnit, ncsn);
        nonconformToUpdate.setNcWhoResp(request.getNcWhoResp());
        nonconformToUpdate.setRevision(nonconformToUpdate.getRevision() + 1); //lgh - 4/9/2016 - 32305
        result = nonconformanceClosureDAO.commitChanges(nonconformToUpdate);
        if(result) {
            /**Save Audit Trail */
            /**
             * TODO : The correct way to save audit trail is based on the setting in GBUsiness Unit. 
             * This setting says whether to write to NonConformHist or not. The setting is ->activateNcAudit.
             * 
             */
            NonconformHist auditTrailRecord = new NonconformHist();
            BeanUtils.copyProperties(auditTrailRecord, nonconformToUpdate);
            nonconformanceClosureDAO.commitChanges(auditTrailRecord);
            
        }
        return response;
    }
    
    public NonconformProcessToCloseResponseDTO processToClose(NonconformProcessToCloseRequestDTO request) throws Exception {
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, NonconformProcessToCloseRequestDTO.class));
        }
        
        NonconformProcessToCloseResponseDTO response = new NonconformProcessToCloseResponseDTO();
        Long ncsn = request.getNcsn();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String loginId = request.getLoginId();
        String notifyAuthorWhenCls = request.getNotifyAuthorWhenCls();
        String ncWhoResp = request.getNcWhoResp();
        boolean canCloseIP = false;
        //If task plan is not complete, we can not continue.
        if (!nonconformanceClosureDAO.isTaskPlanComplete(businessUnit, masterBusinessUnit, ncsn)){
            response.setSuccess("F");
            response.setErrorMessage("TaskPlan is not complete");
            return response;
        }
        //Future functionality for email update:
        if ("T".equals(notifyAuthorWhenCls)){
            tipquaNotificationsDAO.recordSubscriptionEmailInfo();//Stub for future implementation.
        }
        //Should never be null, malformed input if null.
        if (ncWhoResp == null){
            response.setSuccess("F");
            response.setErrorMessage("ncWhoResp is blank.");
            return response;
        }
        //Get and update nonconform table row:
        Nonconform nonconformToUpdate = nonconformanceClosureDAO.getNonconformToUpdate(businessUnit, ncsn);
        String originalStatus = nonconformToUpdate.getNcStatus();
        nonconformToUpdate.setNcStatus("CLS");
        nonconformToUpdate.setNcDateCls(dateUtils.getCurrentDBDate());
        nonconformToUpdate.setNcDeptResp(userDAO.getDeptForUser(businessUnit, loginId));
        
        nonconformanceService.doMrbUploadClose(nonconformToUpdate);
        
        if (nonconformToUpdate.getModLinkSn() != null && nonconformToUpdate.getModLinkSn() > 0 && "F".equals(nonconformToUpdate.getModLinkBroken())){
            //TODO: rjw - Only did IP for the GE iFrame, need to implement the 
            //  close functionality for RI also.
            if ("IP".equals(nonconformToUpdate.getModLinkFrom())){
                processingClosingIP(response, nonconformToUpdate, businessUnit, masterBusinessUnit, ncsn, loginId, canCloseIP);
            }
            if ("SN".equals(nonconformToUpdate.getModLinkFrom())){
                processClosingSN(nonconformToUpdate, masterBusinessUnit, loginId);
            }
        }
        nonconformToUpdate.setLastEscLoginid("");
        nonconformToUpdate.setEscsn(null);
        nonconformanceClosureDAO.commitChanges(nonconformToUpdate);
        
        agingService.saveAgingInfo("NC", nonconformToUpdate.getNcsn(), originalStatus, nonconformToUpdate.getNcStatus(), 
                            nonconformToUpdate.getNcWhoResp(), nonconformToUpdate.getNcDeptResp(), nonconformToUpdate.getNcRev(),
                            null, loginId, nonconformToUpdate.getBusinessUnit());
        
        workOrderService.updateWorkOrderOperationStepCounts(nonconformToUpdate.getBusinessUnit(), nonconformToUpdate.getWorkOrder(), nonconformToUpdate.getOperationCode(), nonconformToUpdate.getStepOrder(), nonconformToUpdate.getStepOrderSub());

        
        response.setSuccess("T");
        return response;
    }
    
    public BaseDTO writeSnTestInspectRecord(Nonconform nonconform, IpRecord ipRecord, String masterBusinessUnit, String loginId, String dispCode, String serialNum) throws Exception {
        if (isNull(nonconform)){
            throw new IllegalArgumentException(DebugUtility.objToString(nonconform, Nonconform.class));
        }
        if (isNull(ipRecord)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipRecord, IpRecord.class));
        }
        
        BaseDTO response = null;
        String businessUnit = nonconform.getBusinessUnit();
        long ncsn = nonconform.getNcsn();
        
        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
        snProcRequestDTO.setBusinessUnit(businessUnit);
        snProcRequestDTO.setPartNumber(nonconform.getNcPn());
//        snProcRequestDTO.setPartRevision(nonconform.getNcPnRev());
        snProcRequestDTO.setWorkOrder(ipRecord.getWorkOrder());
        snProcRequestDTO.setOperationCode(ipRecord.getOperationCode());
        snProcRequestDTO.setWorkCenter(ipRecord.getWorkCenter());
        snProcRequestDTO.setReinspect("T".equals(ipRecord.getReinspect()));
        snProcRequestDTO.setStepOrder(ipRecord.getStepOrder());
        snProcRequestDTO.setStepOrderSub(ipRecord.getStepOrderSub());
        if ("A".equals(dispCode)) {
            snProcRequestDTO.setAccepted(Boolean.TRUE);
        } else {
            snProcRequestDTO.setAccepted(Boolean.FALSE);
        }        
        
        //TODO: rjw - need to implement things like TGTMasterToolUsage, TFlowSpc,
        //  and the MRBUploads.
        List<IpTransact> ipTransacts = inspectionDAO.getIpTransactsByMRP(ipRecord.getIpsn(), ipRecord.getBusinessUnit(), "N");                
        List<NCLetterDTO> ncLetters = null;
                
        for (IpTransact ipTransact: ipTransacts) {
            snProcRequestDTO.setHeatCode(ipTransact.getHeatCode());
            snProcRequestDTO.setDateCode(ipTransact.getDateCode());
            snProcRequestDTO.setLotCode(ipTransact.getLotCode());
            snProcRequestDTO.setNcQtyNc(ipTransact.getQuantity());
            snProcRequestDTO.setDateCodeQuantity(ipTransact.getQuantity());
            snProcRequestDTO.setOperator(ipTransact.getWhoResp());
            snProcRequestDTO.setOperationCode(ipRecord.getOperationCode());
            snProcRequestDTO.getSerialnum().clear(); 
            String serialno = ipTransact.getSerialNum();
            if (StringUtils.isNotEmpty(serialno)) {
                snProcRequestDTO.getSerialnum().add(serialno);
            }
            
            if ("N".equals(ipTransact.getMrpStatus())) {
                if (ncLetters == null) {
                    ncLetters = nonconformanceClosureDAO.getNonconformanceLetterInfo(businessUnit, masterBusinessUnit, ncsn);
                }
                for (NCLetterDTO ncLetter : ncLetters){
                    
                    if (ncLetter.getSerialNumbers().contains(serialno) || StringUtils.isEmpty(serialno)) {
                        snProcRequestDTO.setNcnumber(nonconform.getNcnumber());
                        snProcRequestDTO.setNcsn(ncsn);
                        snProcRequestDTO.setNcLetter(ncLetter.getNcLetter());
                        snProcRequestDTO.setDefectCode(ncLetter.getDefectCode());
                        snProcRequestDTO.setDefectQty(ipTransact.getQuantity());
                        response = snProcService.executeSnProc(snProcRequestDTO, false);
                    }
                }
            } else {
                if ("S".equals(ipTransact.getMrpStatus())) {
                    snProcRequestDTO.setDefectCode("IPSCRAP");
                } else {
                    snProcRequestDTO.setDefectCode("0");
                }
                response = snProcService.executeSnProc(snProcRequestDTO, false);
            }
            
            //If the dispCode is M set the mrpStatus to N otherwise set it to the dispCode
            ipTransact.setMrpStatus("M".equals(dispCode) ? "N" : dispCode);
            ipTransact.setWhoResp(loginId);
            ipTransact.setDateTransact(dateUtils.getCurrentDBDate());
            
            nonconformanceClosureDAO.commitChanges(ipTransact);
            
            inspectionService.writeSnTestInspectRecord(ipRecord, ipTransact);
            
        }
        if (response == null) {
            response = new BaseDTO();
        }
        return response;
    }
    
    public void recordAgingInfo(){}//Stub to be implemented later.
    
    private void pushHeaderInfoToResponse(Nonconform nonconform, NonconformCloseResponseDTO response) throws Exception{
        if (isNull(nonconform)){
            throw new IllegalArgumentException(DebugUtility.objToString(nonconform, Nonconform.class));
        }
        if (isNull(response)){
            throw new IllegalArgumentException(DebugUtility.objToString(response, NonconformCloseResponseDTO.class));
        }
        
        PropertyHelper.copyProperties(nonconform, response, PropertyHelper.getNullPropertyNames(nonconform));
        
        response.setNcPnDesc(nonconformanceService.getPartDescription(response.getNcPn(), response.getBusinessUnit()));
//        response.setNcnumber(nonconform.getNcnumber());
//        response.setNonconformPk(nonconform.getNonconformPk());
//        response.setNcsn(nonconform.getNcsn());
//        response.setNcPn(nonconform.getNcPn());
//        response.setNcStatus(nonconform.getNcStatus());
//        response.setNcWhoResp(nonconform.getNcWhoResp());
//        response.setNcSummary(nonconform.getNcSummary());
//        response.setNcInspector(nonconform.getNcInspector());
//        response.setNcQtyNc(nonconform.getNcQtyNc());
//        response.setNcLotQty(nonconform.getNcLotQty());
//        response.setNcQtyInsp(nonconform.getNcQtyInsp());
//        response.setOperationCode(nonconform.getOperationCode());
//        response.setStepOrder(nonconform.getStepOrder());
//        response.setStepOrderSub(nonconform.getStepOrderSub());
//        response.setHoldOperationCode(nonconform.getHoldOperationCode());
//        response.setHoldStepOrder(nonconform.getHoldStepOrder());
//        response.setHoldStepOrderSub(nonconform.getHoldStepOrderSub());
//        response.setReworkOperationCode(nonconform.getReworkOperationCode());
//        response.setReworkStepOrder(nonconform.getReworkStepOrder());
//        response.setReworkStepOrderSub(nonconform.getReworkStepOrderSub());
//        response.setNcCommodity(nonconform.getNcCommodity());
//        response.setNcPartCriticality(nonconform.getNcPartCriticality());
//        response.setNcLocation(nonconform.getNcLocation());
//        response.setWorkOrder(nonconform.getWorkOrder());
//        response.setNcFactoryCode(nonconform.getNcFactoryCode());
//        response.setNcProgramcode(nonconform.getNcProgramcode());
//        response.setBusinessUnit(nonconform.getBusinessUnit());
//        response.setWhoModified(nonconform.getWhoModified());
//        response.setDateModified(nonconform.getDateModified());
//        response.setNextEscDate(nonconform.getNextEscDate());
//        response.setLastEscLoginid(nonconform.getLastEscLoginid());
//        response.setRevision(nonconform.getRevision());
//        response.setTaskPlanComplete(nonconform.getTaskPlanComplete());
//        response.setNcLotControlled(nonconform.getNcLotControlled());
//        response.setEscsn(nonconform.getEscsn());
//        response.setNcDeptResp(nonconform.getNcDeptResp());
//        response.setModLinkFrom(nonconform.getModLinkFrom());
//        response.setModLInkSN(nonconform.getModLinkSn());
    }

    public boolean nonconformanceCheckTaskIsComplete(NonconformProcessToCloseRequestDTO params) throws Exception {
        if (isNull(params)){
            throw new IllegalArgumentException(DebugUtility.objToString(params, NonconformProcessToCloseRequestDTO.class));
        }
        
        String businessUnit = params.getBusinessUnit();
        String masterBusinessUnit = params.getMasterBusinessUnit();
        Long ncsn = params.getNcsn();
        return nonconformanceClosureDAO.isTaskPlanComplete(businessUnit, masterBusinessUnit, ncsn);
    }
    
    private void processingClosingIP(NonconformProcessToCloseResponseDTO response, Nonconform nonconformToUpdate, String businessUnit, String masterBusinessUnit, Long ncsn, String loginId, Boolean canCloseIP) throws Exception{
        String[] ipTypeParameters = nonconformanceClosureDAO.lookupIPTypeParameters(businessUnit, nonconformToUpdate.getModLinkSn());
        //Lock the record:
        recordLockingService.lockRecord(nonconformToUpdate.getModLinkSn(), "IP", loginId, businessUnit);
        IpRecord ipInspection = inspectionDAO.getIpRecord(businessUnit, nonconformToUpdate.getModLinkSn());
        //mwi 6/9/2015 #31965 - If the inspection is not already completed, check to see if we can complete it
        if(!"C".equals(ipInspection.getInspStatus())){
            BigDecimal openNcCount = nonconformanceClosureDAO.getOpenCriteriaCount(nonconformToUpdate.getModLinkSn(), businessUnit, ipTypeParameters[3]);
 			if(openNcCount.compareTo(new BigDecimal(0)) == 0){
                canCloseIP = true;
            }
        }
        BigDecimal acceptQty = new BigDecimal(BigInteger.ZERO);
        BigDecimal rejectQty = new BigDecimal(BigInteger.ZERO);
        if ("T".equals(ipInspection.getIsSerialized())){
            List<String[]> affectedSerials = nonconformanceClosureDAO.getAffectedNCSerials(businessUnit, masterBusinessUnit, ncsn);
            List<String> serialList = null;
        //Calculate inspection quantity before writing into SN_TRANS_HIST table
           for(String[] serial : affectedSerials){
                boolean isPass = false;
                serialList = new ArrayList<>();
                serialList.add(serial[1]);
                if("S".equals(serial[0])){
                    isPass = false;
                }
                else if("A".equals(serial[0])){
                    isPass = true;
                }
                
                BigDecimal inspectionQtyToAcceptOrScrap = snProcService.quantityToAddOrRemoveAsAccepedOrScrap(
                    ipInspection.getWorkOrder(), 
                    ipInspection.getOperationCode(), 
                    ((ipInspection.getStepOrder() != null) ? ipInspection.getStepOrder(): 0), 
                    ((ipInspection.getStepOrderSub() != null) ? ipInspection.getStepOrderSub(): 0), 
                    serial[1], 
                    businessUnit, 
                   isPass);
                
                if(isPass){
                    acceptQty = acceptQty.add(inspectionQtyToAcceptOrScrap);
                }else{
                    rejectQty = rejectQty.add(inspectionQtyToAcceptOrScrap);
                }
            }
           

           
//         }
//        BigDecimal inspectionQuantitiesToChange = new BigDecimal(BigInteger.ZERO);
        
            long scrap = 0, accept = 0, mrb = 0;
            for (String[] affectedSerial : affectedSerials){
                if (affectedSerial[0] == null || "".equals(affectedSerial[0])){//Error, method failed, clean up:
                    //Record must be unlocked.
                    recordLockingService.unLockRecord(nonconformToUpdate.getModLinkSn(), "IP", loginId, businessUnit);
                    response.setSuccess("F");
                    response.setErrorMessage("Missing MRP Disposition on serial number {"+affectedSerial[1]+"}");
                }
                if ("S".equals(affectedSerial[0]) || "R".equals(affectedSerial[0])){
                    scrap++;
                }
                if ("A".equals(affectedSerial[0])){
                    accept++;
                }
                if ("T".equals(ipTypeParameters[0])){//Index 0 of list corresponds to createSnTransRecord.
                    BaseDTO snResponse = writeSnTestInspectRecord(nonconformToUpdate, ipInspection, masterBusinessUnit, loginId,
                            affectedSerial[0], affectedSerial[1]);

                    if (snResponse.getMessage() != null) {                               
                        response.setSuccess("F");
                        response.setErrorMessage("WriteSnTestInspectRecord failed: " + snResponse.getMessage());
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    }
                }

            }
            //TODO: rjw - we still need to fill in "writeSnTestInspect" records for onserialized & LotControlled
            mrb = scrap+accept;
            //Update the previously aquired IP Inspection:
            ipInspection.setQtyAccepted(ipInspection.getQtyAccepted().add(new BigDecimal(accept)));//Update accepted qty.
            ipInspection.setQtyScrap(ipInspection.getQtyScrap().add(new BigDecimal(scrap)));//Update scrap qty.
            ipInspection.setQtyMrb(ipInspection.getQtyMrb().subtract(new BigDecimal(mrb)));//Update mrb qty.
            ipInspection.setRevision(ipInspection.getRevision()+1);//Increment revision.
            ipInspection.setWhoModified(loginId);
            ipInspection.setInspBy(loginId);
            ipInspection.setDateModified(utilDAO.getDBCurrentDate());
        }else{
            //mwi 5/1/2016 #32450 - we need to update the inspected by and related
            //record modification fields for linked non-serialized inspections.
            ipInspection.setRevision(ipInspection.getRevision()+1);//Increment revision.
            ipInspection.setWhoModified(loginId);
            ipInspection.setInspBy(loginId);
            ipInspection.setDateModified(utilDAO.getDBCurrentDate());      
        }
        //mwi 6/9/2016 #31965 - if we can complete the inspection, set the Date Completed and the Inspection Status
        if(canCloseIP){
            ipInspection.setDateCompleted(utilDAO.getDBCurrentDate());
            ipInspection.setInspStatus("C");
        }
        //Commit any changed to ipInspection.
        nonconformanceClosureDAO.commitChanges(ipInspection);
        if(canCloseIP){
            if("T".equals(ipInspection.getIsSerialized())){
                Date currentDBDate = dateUtils.getCurrentDBDate();
            inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                ipInspection.getWorkOrder(), 
                businessUnit, 
                ipInspection.getOperationCode(), 
                ((ipInspection.getStepOrder() != null) ? Math.toIntExact(ipInspection.getStepOrder()): 0), 
                ((ipInspection.getStepOrderSub() != null) ? Math.toIntExact(ipInspection.getStepOrderSub()): 0),
                acceptQty,
                rejectQty,
                loginId,
                currentDBDate);
            }
            else{
               inspectionUtilService.updateWOAndWOOperationStepRecordsForNonSerializedIP(businessUnit, masterBusinessUnit, ncsn,ipInspection, loginId);
            }
            
        }
        if (nonconformanceClosureDAO.queryRecordAudit(businessUnit, nonconformToUpdate.getModLinkSn(), ipInspection.getRevision()) == null){
            nonconformanceClosureDAO.updateRecordAudit(ipInspection);
        }
        recordLockingService.unLockRecord(nonconformToUpdate.getModLinkSn(), "IP", loginId, businessUnit);
        recordAgingInfo();//Unimplemented stub.

        //mwi 6/9/2016 #31965 - if we can complete the inspection, set up the data objects and write out a G_HOST_TRANS/DISP record.
        if(canCloseIP){
            SaveInspectionRowRequestDTO inspectionRow = new SaveInspectionRowRequestDTO();
            List<IpTransact> ipTransacts = inspectionDAO.getIpTransactsByMRP(ipInspection.getIpsn(), ipInspection.getBusinessUnit(), "");
            List<SerialNumberSaveDTO> snList = new ArrayList();
            for (IpTransact ipTransact: ipTransacts) {
                SerialNumberSaveDTO serialNumberDto = new SerialNumberSaveDTO();
                serialNumberDto.setSerialNum(ipTransact.getSerialNum());
                serialNumberDto.setMrpStatus(ipTransact.getMrpStatus());
                serialNumberDto.setIpTransactSn(ipTransact.getIpTransactSn());
                snList.add(serialNumberDto);
            }
            inspectionRow.setIpsn(ipInspection.getIpsn());
            inspectionRow.setIsCompleting(true);
            inspectionRow.setIsSaving(true);
            inspectionRow.setIsCriteriaRowSaving(false);
            inspectionRow.setInspStatus(ipInspection.getInspStatus());
            inspectionRow.setQtyAccepted(ipInspection.getQtyAccepted());
            inspectionRow.setQtyRejected(ipInspection.getQtyRejected());
            inspectionRow.setQtyMrb(ipInspection.getQtyMrb());
            inspectionRow.setWhoModified(ipInspection.getWhoModified());
            inspectionRow.setDateModified(ipInspection.getDateModified());
            inspectionRow.setHostOrderNumber(ipInspection.getHostOrderNumber());
            inspectionRow.setInspBy(ipInspection.getInspBy());
            inspectionRow.setSerialNumbers(snList);

            inspectionService.saveGHostTrans(inspectionRow, ipInspection);

            //Call ToolUsage service to record tool usage on this completed Inspection.
            RecordToolUsageRequestDTO req = new RecordToolUsageRequestDTO();
            req.setModuleSn(ipInspection.getIpsn());
            req.setWhoModified(loginId);
            req.setBusinessUnit(businessUnit);
            req.setMasterBusinessUnit(masterBusinessUnit);
            req.setWorkOrder(ipInspection.getWorkOrder());
            req.setPartNumber(ipInspection.getPartNumber());
            req.setOperation(ipInspection.getOperationCode());
            req.setFactoryCode(ipInspection.getFactoryCode());
            req.setLocationCode(ipInspection.getLocation());
            req.setWorkCenter(ipInspection.getWorkCenter());
            req.setProgramCode(ipInspection.getProgramCode());
            req.setProject(ipInspection.getProject());
            req.setStepOrder(ipInspection.getStepOrder());
            req.setStepOrderSub(ipInspection.getStepOrderSub());
            GContract contract = contractDAO.getContract(ipInspection.getProject(), businessUnit);
            if(!isNull(contract)) {
                req.setContract(contract.getContract());
            }
            AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, businessUnit);
            if(!isNull(acIdsBum)) {
                req.setDeptNumber(acIdsBum.getDeptNum());
            }              
            toolUsageService.updateToolUsageIP(req);                    
        }
    }
    
    
    
    private void processClosingSN(Nonconform nonconform, String masterBusinessUnit, String loginId) throws Exception{
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(nonconform.getBusinessUnit());
        if ("F".equals(gBusinessUnit.getActivateOutboundTestInsp())){
            return;
        }
        if ("TIPQA".equals(gBusinessUnit.getInterfaceType()) || "TIPQA".equals(gBusinessUnit.getSecInterfaceType())){
            SnTransHist snTransHist = snProcDAO.getSnTransHistWithoutFailChain(nonconform.getModLinkSn(), nonconform.getBusinessUnit());
            if (!isNull(snTransHist) && !"".equals(snTransHist.getWorkOrder())){
                if (isNull(snTransHist.getSerialnum()) || "".equals(snTransHist.getSerialnum())) {
                    writeNonSerializedSNOutboundRecord(nonconform, snTransHist, masterBusinessUnit, loginId);
                } else {
                    writeSerializedSNOutboundRecord(nonconform, snTransHist, masterBusinessUnit, loginId);
                }   
            }
        }
        // get nonconform serials
        List<NcSerialMaster> serMasterList = nonconformanceDAO.getNcSerialMasters(nonconform.getNcsn(), nonconform.getBusinessUnit());
        List<String> serials = serMasterList.stream().map(e -> e.getSn()).collect(Collectors.toList());
        List<SerialNcEntryDTO> slist = nonconformanceDAO.getSerialNcEntries(nonconform.getBusinessUnit(), nonconform.getWorkOrder(), nonconform.getOperationCode(), nonconform.getStepOrder(), nonconform.getStepOrderSub());
        if (!slist.isEmpty()) {
            
            String[] exclude = { "snsn", "snTransCurrPk", "revision", "whoModified", "dateModified", "ncsn", "ncnumber", "ncLetter", "accepted" };
            String[] exclude2 = { "snsn", "snTransHistPk", "revision", "whoModified", "dateModified", "ncsn", "ncnumber", "ncLetter", "retestInsp", "defectnum", "defectQty" };
                
            for (String sn : serials) {
                List<SerialNcEntryDTO> s = slist.stream().filter(e -> sn.equals(e.getSerialNumber())).collect(Collectors.toList());
                if ( !s.isEmpty() ) {
                    List<SerialNcEntryDTO> notClosed = s.stream().filter( item -> item.getNcsn() != null && item.getNcsn() != nonconform.getNcsn() && !"CLS".equals(item.getNcStatus())).collect(Collectors.toList());
                    if (notClosed.isEmpty()) {
                        SerialNcEntryDTO last = s.get(s.size() - 1);
                        if ("A".equalsIgnoreCase(last.getDisposition())) {
                            // get transCurr and transHist records to copy
                            SnTransCurr curr = snProcDAO.getSnTransCurr(nonconform.getBusinessUnit(), nonconform.getWorkOrder(), nonconform.getOperationCode(), last.getSerialNumber());
                            SnTransHist hist = snProcDAO.getSnTransHist(nonconform.getBusinessUnit(), nonconform.getWorkOrder(), nonconform.getOperationCode(), last.getSerialNumber());

                            // build retest/pass records
                            SnTransCurr newCurr = new SnTransCurr();
                            PropertyHelper.copyProperties(curr, newCurr, exclude);
                            newCurr.setRevision(0);
                            newCurr.setWhoModified("system");
                            newCurr.setAccepted("T");
                            newCurr.setPassFail("P");
                            snProcDAO.saveSnTransCurr(newCurr);

                            SnTransHist newHist = new SnTransHist();
                            PropertyHelper.copyProperties(hist, newHist, exclude2);
                            newHist.setRevision(0);
                            newHist.setWhoModified("system");
                            newHist.setRetestInsp("T");
                            newHist.setDefectnum("0");
                            newHist.setDefectQty(Long.valueOf(0));
                            snProcDAO.saveSnTransHist(newHist);

                        }
                    }
                }
            }
        }
        
    }
    
    private void saveSnGHostTrans(Nonconform nonconform, SnTransHist snTransHist, String masterBusinessUnit, long accept, long reject, long scrap, long destroy) throws Exception{
        if ((accept + scrap + reject + destroy) > 0){
            GWorkOrderOperationSteps operationStep = workOrderDAO.getGWorkOrderOperationStep(snTransHist.getWorkOrder(), snTransHist.getOperation(), Long.toString(snTransHist.getStepOrder()), Long.toString(snTransHist.getStepOrderSub()), snTransHist.getBusinessUnit(), masterBusinessUnit);

            GHostTrans gHostTrans = new GHostTrans();
            gHostTrans.setModuleCode("SN");
            gHostTrans.setTranstat("R");

            gHostTrans.setInspId(snTransHist.getSnsn());
            gHostTrans.setQaOrderNumber(snTransHist.getWorkOrder());
            gHostTrans.setBusinessUnit(snTransHist.getBusinessUnit());
            gHostTrans.setOperationCode(snTransHist.getOperation());
            gHostTrans.setStepOrder(snTransHist.getStepOrder());
            gHostTrans.setStepOrderSub(snTransHist.getStepOrderSub());
            gHostTrans.setHostOrganization(snTransHist.getHostOrganization());
            gHostTrans.setOpControlInspection(snTransHist.getOpControlInspection());
            gHostTrans.setOpControlManufacturing(snTransHist.getOpControlManufacturing());
            gHostTrans.setOpControlOsp(snTransHist.getOpControlOsp());

            gHostTrans.setDateModified(dateUtils.getCurrentSQLDate());
            gHostTrans.setDateCompleted(dateUtils.getCurrentSQLDate());

            gHostTrans.setQtyAccepted(new BigDecimal(accept));
            gHostTrans.setQtyMrb(new BigDecimal(0L));
            gHostTrans.setQtyRejected(new BigDecimal(reject));
            gHostTrans.setQtyScrap(new BigDecimal(scrap));
            gHostTrans.setQtyDestroyed(new BigDecimal(destroy));

            gHostTrans.setNcsn(nonconform.getNcsn());
            gHostTrans.setInspBy(nonconform.getWhoModified());
            gHostTrans.setNcSummary(nonconform.getNcSummary());
            gHostTrans.setPartNumber(nonconform.getNcPn());
            gHostTrans.setPartRevision(nonconform.getNcPnRev());
            gHostTrans.setNcReferenceDoc(nonconform.getNcReferenceDoc());
            gHostTrans.setPersonnelId(userDAO.getPersonnelId(nonconform.getWhoModified()));
            gHostTrans.setOrigLotQty(nonconform.getNcLotQty());
            inspectionDAO.saveGHostTrans(gHostTrans);
        }
    }
    
    private void writeSerializedSNOutboundRecord(Nonconform nonconform, SnTransHist snTransHist, String masterBusinessUnit , String loginId) throws Exception{
        Long ncsn = nonconform.getNcsn();
        String businessUnit = nonconform.getBusinessUnit();
        
        List<Object[]> queryResponse = nonconformanceClosureDAO.getNcClsSerialDisp(businessUnit, masterBusinessUnit, ncsn);
        
        if (queryResponse.isEmpty()){
            return;
        }
        
        long accept = 0;
        long reject = 0;
        long scrap = 0;
        long destroy = 0;
        for (Object[] row : queryResponse){
            if (isNull(row[1])) {
                return;
            }
            else if ("A".equals(row[1])){
                accept++;
            }
            else if ("R".equals(row[1])){
                reject++;
            }
            else if ("S".equals(row[1])){
                scrap++;
            }
            else if ("D".equals(row[1])){
                destroy++;
            }
        }
        
        BigDecimal acceptQty = new BigDecimal(BigInteger.ZERO);
        BigDecimal rejectQty = new BigDecimal(BigInteger.ZERO);
        for(Object[] serial : queryResponse){
                boolean isPass = false; 
                boolean isAcceptOrScrap = false;

                
                if("S".equals(serial[1])){
                    isPass = false;
                    isAcceptOrScrap = true;
                }
                else if("A".equals(serial[1])){
                    isPass = true;
                    isAcceptOrScrap = true;
                }
                
                if(isAcceptOrScrap){
                    BigDecimal inspectionQtyToAcceptOrScrap = snProcService.quantityToAddOrRemoveAsAccepedOrScrap(
                        nonconform.getWorkOrder(), 
                        nonconform.getOperationCode(), 
                        ((nonconform.getStepOrder() != null) ? nonconform.getStepOrder(): 0), 
                        ((nonconform.getStepOrderSub() != null) ? nonconform.getStepOrderSub(): 0), 
                        serial[1].toString(), 
                        businessUnit, 
                       isPass);

                    if(isPass){
                        acceptQty = acceptQty.add(inspectionQtyToAcceptOrScrap);
                    }else{
                        rejectQty = rejectQty.add(inspectionQtyToAcceptOrScrap);
                    }
                }

            }
           
            Date currentDBDate = dateUtils.getCurrentDBDate();
            inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                nonconform.getWorkOrder(), 
                businessUnit, 
                nonconform.getOperationCode(), 
                ((nonconform.getStepOrder() != null) ? Math.toIntExact(nonconform.getStepOrder()): 0), 
                ((nonconform.getStepOrderSub() != null) ? Math.toIntExact(nonconform.getStepOrderSub()): 0),
                acceptQty,
                rejectQty,
                loginId,
                currentDBDate);
           
        
        saveSnGHostTrans(nonconform, snTransHist, masterBusinessUnit, accept, reject, scrap, destroy);
        
        for (Object[] row : queryResponse){
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setModuleCode("SN");
            gHostTransDisp.setTranstat("R");
            gHostTransDisp.setQaOrderNumber(snTransHist.getWorkOrder());
            gHostTransDisp.setBusinessUnit(snTransHist.getBusinessUnit());
            gHostTransDisp.setSerialNum((String)row[0]);
            gHostTransDisp.setDisposition((String)row[1]);
            gHostTransDisp.setQuantity(new BigDecimal(1L));
            gHostTransDisp.setdateModified(dateUtils.getCurrentSQLDate());
            inspectionDAO.saveGHostTransDisp(gHostTransDisp);
        }
    }
    
    private void  writeNonSerializedSNOutboundRecord(Nonconform nonconform, SnTransHist snTransHist, String masterBusinessUnit, String loginId) throws Exception{
        Long ncsn = nonconform.getNcsn();
        String businessUnit = nonconform.getBusinessUnit();
        
        List<Object[]> queryResponse = nonconformanceClosureDAO.getNcClsNonserialDisp(businessUnit, masterBusinessUnit, ncsn);
        
        if (queryResponse.isEmpty()){
            return;
        }
        
        long accept = 0;
        long reject = 0;
        long scrap = 0;
        long destroy = 0;
        
        for (Object[] row : queryResponse){
            if (isNull(row[1])) {;
                logger.debug("MRP Disposition code is null for this nonconformance :"+ nonconform);
                return;
            }
            long physicalQtyInNcClosure = ((isNull(row[0])) ? 0L: ((BigDecimal)row[0]).longValueExact());
            String mrpDispositionCode = (String) row[1];
            switch(mrpDispositionCode) {
                case "A":
                    accept +=physicalQtyInNcClosure;
                    break;
                case "R":
                    reject +=physicalQtyInNcClosure;
                    break;
                case "S":
                    scrap +=physicalQtyInNcClosure;
                    break;
                case "D":
                    destroy +=physicalQtyInNcClosure;
                    break;
                default:
                    logger.debug("UnSupported MRP Disposition code for this nonconformance :"+ nonconform);
                    break;
            }
        }
        
        BigDecimal acceptQty = new BigDecimal(BigInteger.ZERO);
        BigDecimal rejectQty = new BigDecimal(BigInteger.ZERO);
//        for(Object[] serial : queryResponse){
                boolean isPass = false;
                boolean isAcceptOrScrap = false;
                
                if(accept > 0){
                    isPass = true;
                    isAcceptOrScrap = true;
                }
                else if(scrap > 0){
                    isPass = false;
                    isAcceptOrScrap = true;
                }
                
                if(isAcceptOrScrap){
                    BigDecimal inspectionQtyToAcceptOrScrap = snProcService.quantityToAddOrRemoveAsAccepedOrScrap(
                        nonconform.getWorkOrder(), 
                        nonconform.getOperationCode(), 
                        ((nonconform.getStepOrder() != null) ? nonconform.getStepOrder(): 0), 
                        ((nonconform.getStepOrderSub() != null) ? nonconform.getStepOrderSub(): 0), 
                        null, 
                        businessUnit, 
                       isPass);
                    BigDecimal acceptedQty = new BigDecimal(accept);
                    BigDecimal scrapedQty = new BigDecimal(scrap);
                    
                    if(isPass){
                        if(BigDecimal.ONE.equals(inspectionQtyToAcceptOrScrap)){
                            acceptQty = acceptQty.add(acceptedQty);
                        }

                    }else{
                         if(BigDecimal.ONE.equals(inspectionQtyToAcceptOrScrap)){
                            rejectQty = rejectQty.add(scrapedQty);
                        }
                        
                    }
                    
                    Date currentDBDate = dateUtils.getCurrentDBDate();
                    inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                        nonconform.getWorkOrder(), 
                        businessUnit, 
                        nonconform.getOperationCode(), 
                        ((nonconform.getStepOrder() != null) ? Math.toIntExact(nonconform.getStepOrder()): 0), 
                        ((nonconform.getStepOrderSub() != null) ? Math.toIntExact(nonconform.getStepOrderSub()): 0),
                        acceptQty,
                        rejectQty,
                        loginId,
                        currentDBDate);
                }
//            }
        saveSnGHostTrans(nonconform, snTransHist, masterBusinessUnit, accept, reject, scrap, destroy);
    }
}
