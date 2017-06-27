package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.OperationStepDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.Logger;
/**
 *
 * @author rjw
 */
@Service(value = "SnProcService")
@Scope("singleton")
public class SnProcService {
    @Autowired
    private SnProcDAO snProcDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    SnSetupDAO snSetupDAO;
    
    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;
    
    @Autowired
    WorkOrderDAO workOrderDAO;
    
    @Autowired
    InspectionDAO inspectionDAO;
    
    @Autowired
    ToolUsageService toolUsageService;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;

    final static Logger logger = LogManager.getLogger(SnProcService.class);
    private SnSetup snSetup;
    private boolean inspectionOperation;    
    long nextOpStepOrder = 0L;
    long nextOpStepOrderSub = 0L;
    private Long currentSnsn;

    public SnProcResponseDTO executeSnProc(SnProcRequestDTO aRequest, boolean isInsertOutbound) throws SQLException, Exception {
        SnProcResponseDTO responseDTO = new SnProcResponseDTO();
        initializeSetup(aRequest);
        SnTransSnDTO snTransSnDTO = new SnTransSnDTO();
        //JPC 4/13/16 ID#32344 Per review with jmw at this point there is nothing the web user can do if a validation fails here.  
        // Plus all this data that is checked except defect code from NC is from Proficy. 
//        if (!validateSnProcData(aRequest)) {
//            responseDTO.setMessage(aRequest.getMessage());
//            return responseDTO;
//        }
                
        try {
            //Create G_HOST_TRANS record for this test/inspection.
            long currHostTransPk = insertOutBoundSnHeader(aRequest,isInsertOutbound);  
            
            //If the serial number array is null or empty, then fill it with one record where the serial number is empty string.
            if (aRequest.getSerialnum() == null) {
                List<String> serialList = new ArrayList();
                serialList.add("");
                aRequest.setSerialnum(serialList);
            } else if (aRequest.getSerialnum().isEmpty()) {
                aRequest.getSerialnum().add("");
            }
            for(String serialnum : aRequest.getSerialnum()){
                try {
                    snTransSnDTO = processSerialNumber(aRequest, serialnum);
                } catch (Throwable ex) {
                    ex.printStackTrace();
                    responseDTO = new SnProcResponseDTO();
                    responseDTO.setIsSuccess(false);
                    responseDTO.setMessage(ex.toString());
                    responseDTO.setMessageType(MESSAGE_TYPE.ERROR);
                    java.util.logging.Logger.getLogger(SnProcService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                    Exception exception = new Exception(ex);
                    throw exception;                    
                }
                if(!snTransSnDTO.getIsSuccess()){
                    responseDTO.setIsSuccess(snTransSnDTO.getIsSuccess());
                    responseDTO.setMessage(snTransSnDTO.getMessage());
                    responseDTO.setMessageType(snTransSnDTO.getMessageType());
                    return responseDTO;
                } else {
                    if (isNull(responseDTO.getSnTransSnDTOList())){
                        List<SnTransSnDTO> newList = new ArrayList();
                        newList.add(snTransSnDTO);
                        responseDTO.setSnTransSnDTOList(newList);
                    } else {
                        responseDTO.getSnTransSnDTOList().add(snTransSnDTO);
                    }
                }
                if(isInsertOutbound && !"".equals(serialnum)){
                    insertOutBoundSnDisp(aRequest, serialnum, currentSnsn, currHostTransPk);
                }
            }
        } catch(Throwable ex){
            ex.printStackTrace();
            responseDTO.setMessage(ex.toString());
            java.util.logging.Logger.getLogger(SnProcService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
            Exception exception = new Exception(ex);
            throw exception;
        }
        return responseDTO;
    }
    
    private void initializeSetup(SnProcRequestDTO aRequest){
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        snSetup = snSetupDAO.getSnSetup(aRequest.getBusinessUnit());

        GOperation gOperation = operationDAO.getOperation(aRequest.getOperationCode(), aRequest.getBusinessUnit(), userService.getParentBusinessUnit(aRequest.getBusinessUnit())); 
        inspectionOperation = gOperation != null && Objects.equals(gOperation.getOpControlInspection(), "T");
        if ((gOperation != null) && (gOperation.getRevision() > 0)) {
            aRequest.setOpCodeRevision(gOperation.getRevision());
        } else {
            aRequest.setOpCodeRevision(1L);
        }
    }
    
    /* Unused until code above is uncommented.
    private Boolean validateSnProcData (SnProcRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, SnProcRequestDTO.class));
        }
        if(isNull(snSetup)){
            throw new IllegalArgumentException(objToString(snSetup, SnSetup.class));
        }
        ResultAndMessage resultPair;
        boolean result = true;
        String tempMessage = "";
        ValidationType validation;

        //Validate Work Order
        if ("V".equals(snSetup.getWoValidate()) && (
                Objects.equals(snSetup.getDfltLabelOpCode(), aRequest.getOperationCode())
                || Objects.equals(snSetup.getDfltReAsgnOpcde(), aRequest.getOperationCode()))) {
            
            validation = ValidationType.fromString(snSetup.getWoValidate());
            resultPair = validationService.validateWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit(), validation);
            result = resultPair.isSuccessful && result;
            tempMessage = tempMessage + System.lineSeparator() + resultPair.message;            
        }

        //Validate part number
        validation = ValidationType.fromString(snSetup.getPnValidate());
        resultPair = validationService.validatePart(aRequest.getPartNumber(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;
        
        //Validate Operation Code
        validation = ValidationType.fromString(snSetup.getOperationValidate());
        resultPair = validationService.validateOperation(aRequest.getOperationCode(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        //Validate Defect Code
        validation = ValidationType.fromString(snSetup.getDefectValidate());
        resultPair = validationService.validateDefectCode("GBL", aRequest.getDefectCode(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;
        
        if (!result) {
           tempMessage = "Record not saved due to the following validation problems: " 
                   + System.lineSeparator() + tempMessage;
           aRequest.setMessage(tempMessage);
        }
        
        return result;        
    }
    */
    private long insertOutBoundSnHeader(SnProcRequestDTO aRequest, boolean isInsertOutbound) throws SQLException, Exception{
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String woHostOrg = "";
        if (isInsertOutbound && inspectionOperation && "SNTI".equals(aRequest.getTransactionType())) {
            java.sql.Date currentDBDate = dateUtils.getCurrentSQLDate(); 
            GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
            if (gWorkOrder != null) {
                woHostOrg = gWorkOrder.getHostOrganization();
            }
            GHostTrans gHostTrans = new GHostTrans();
            gHostTrans.setModuleCode("SN");
            gHostTrans.setQaOrderNumber(aRequest.getWorkOrder());
            gHostTrans.setBusinessUnit(aRequest.getBusinessUnit());
            gHostTrans.setOperationCode(aRequest.getOperationCode());
            gHostTrans.setStepOrder(aRequest.getStepOrder());
            gHostTrans.setStepOrderSub(aRequest.getStepOrderSub());
            gHostTrans.setPartNumber(aRequest.getPartNumber());
            gHostTrans.setPartRevision(aRequest.getPartRevision());
            gHostTrans.setHostOrganization(woHostOrg);
            gHostTrans.setOpControlInspection("T");
            gHostTrans.setOpControlManufacturing("F");
            gHostTrans.setOpControlOsp("F");
            gHostTrans.setTranstat("R");
//              gHostTrans.setInspId(ipsn);
            gHostTrans.setDateModified(currentDBDate);
            gHostTrans.setDateCompleted(currentDBDate);
            gHostTrans.setInspBy(aRequest.getLoginId());

            gHostTrans.setOrigLotQty(new BigDecimal(aRequest.getDateCodeQuantity()));
            gHostTrans.setQtyScrap(new BigDecimal(0L));
            gHostTrans.setQtyDestroyed(new BigDecimal(0L));

            if (aRequest.getDefectCode() != null && !aRequest.getDefectCode().equals("0")){
                if (!isNull(aRequest.getNcsn()) && aRequest.getNcsn() != 0){
                    gHostTrans.setNcsn(aRequest.getNcsn());
                    gHostTrans.setNcnumber(aRequest.getNcnumber());
                    gHostTrans.setNcSummary(aRequest.getNcSummary());
                    gHostTrans.setQtyAccepted(new BigDecimal(0L));
                    gHostTrans.setQtyMrb(new BigDecimal(aRequest.getDefectQty()));
                    gHostTrans.setQtyRejected(new BigDecimal(0L));
                } else {
                    gHostTrans.setQtyAccepted(new BigDecimal(0L));
                    gHostTrans.setQtyMrb(new BigDecimal(0L));
                    gHostTrans.setQtyRejected(new BigDecimal(aRequest.getDateCodeQuantity()));
                }
            } else {
                gHostTrans.setQtyAccepted(new BigDecimal(aRequest.getDateCodeQuantity()));
                gHostTrans.setQtyMrb(new BigDecimal(0L));
                gHostTrans.setQtyRejected(new BigDecimal(0L));
            }

            logger.log(Level.DEBUG, "save gHostTrans data");
            return inspectionDAO.saveGHostTrans(gHostTrans);
        }
        return 0;
    }

    private SnTransSnDTO processSerialNumber(SnProcRequestDTO aRequest, String serialNum) throws Exception{        
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        SnTransSnDTO responseDTO = new SnTransSnDTO();
        String result;
//        String nextOp;
        Long assetId = 0L;
        SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()), serialNum);
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();
            PropertyHelper.copyProperties(aRequest, snTransCurr);
            snTransCurr.setSerialnum(serialNum);
            snTransCurr.setOperator(aRequest.getLoginId());
            snTransCurr.setLineQty(0L);
        }

        OperationStepDTO nextOp = getNextOperation(aRequest, snTransCurr.getWorkOrder());
        if (Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = validateSNPNAssign(aRequest, serialNum);
            if (!result.isEmpty()) {
                responseDTO.setMessage(result);
                responseDTO.setMessageType(MESSAGE_TYPE.ERROR);
                responseDTO.setIsSuccess(false);
                return responseDTO;
            }
            
            if (snProcDAO.isAssetManaged(aRequest)) {
                assetId = snProcDAO.getAssetId(aRequest);
                if (assetId == 0) {
                    responseDTO.setMessage("Warning: Unable to generate a random Asset Number due to "
                            + "the upper and lower limits being too restrictive. " 
                            + " Please adjust your limits in the Business Unit Maintenance Screen."
                            + " Serial Number: " + serialNum
                            + " Part Number: " + aRequest.getPartNumber()
                            + " Business Unit: " + aRequest.getBusinessUnit()
                            + aRequest.getMessage());
                    responseDTO.setMessageType(MESSAGE_TYPE.ERROR);
                    responseDTO.setIsSuccess(false);
                    return responseDTO;
                }
            }
            
            long revision = snProcDAO.getMaxRev(aRequest, serialNum);
            GSerialAssign serialAssign = snProcDAO.getGSerialAssign(aRequest, serialNum);
            if (serialAssign == null) {
                serialAssign = new GSerialAssign();
                PropertyHelper.copyProperties(aRequest, serialAssign, PropertyHelper.getNullPropertyNames(aRequest));
            }
            serialAssign.setRevision(revision);
            serialAssign.setWhoModified("system");
            serialAssign.setDateModified(dateUtils.getCurrentDBDate());
            serialAssign.setLabelPrinted("F");
            serialAssign.setOperator(aRequest.getOperator());
            serialAssign.setAssetNumber(assetId);
            serialAssign.setLastOperation(aRequest.getOperationCode());
            
            try {
                snProcDAO.saveGSerialAssign(serialAssign);
            } catch (Throwable e) {
                e.printStackTrace();
                Exception exception = new Exception(e);
                throw exception;
            }
        }
        snTransCurr.setOperator(aRequest.getLoginId());
        snTransCurr.setLastOperation(aRequest.getOperationCode());
        snTransCurr.setNextOperation(nextOp.getOperationCode());
        snTransCurr.setNextOperationStepOrder(nextOp.getOperationCode().equals("NOOP FOUND") ? 0: nextOp.getStepOrder());
        snTransCurr.setNextOperationStepOrderSub(nextOp.getOperationCode().equals("NOOP FOUND") ? 0: nextOp.getStepOrderSub());
        if (Objects.equals(true, aRequest.getAccepted())) {
            snTransCurr.setAccepted("T");
        } else {
            snTransCurr.setAccepted("F");
        }
        if ("0".equals(aRequest.getDefectCode()) || StringHelper.isNullorEmpty(aRequest.getDefectCode())) {
            snTransCurr.setPassFail("P");
        } else {
            snTransCurr.setPassFail("F");
        }
        snTransCurr.setLineQty(aRequest.getNcQtyNc());
        snTransCurr.setNcsn(aRequest.getNcsn() == null ? 0: aRequest.getNcsn());
        //mwi 4/27/2016 #32380 - if we set the Ncsn to 0, we need to clear the Ncnumber as well
        if (snTransCurr.getNcsn() == 0){
            snTransCurr.setNcnumber("");
        }else{
            snTransCurr.setNcnumber(aRequest.getNcnumber());
        }
        snTransCurr.setStepOrder(aRequest.getStepOrder() == null ? 0 : aRequest.getStepOrder());
        snTransCurr.setStepOrderSub(aRequest.getStepOrderSub() == null ? 0 : aRequest.getStepOrderSub());

        if (!"".equals(serialNum)) {
            Boolean rework = serialReworkOrScrapDAO.getSerialIsRework(aRequest.getOperationCode(), aRequest.getBusinessUnit(), 
                    aRequest.getPartNumber(), serialNum, aRequest.getStepOrder(), aRequest.getStepOrderSub());
            snTransCurr.setReworkStep(rework ? "T" : "F");
            aRequest.setReinspect(rework); 
        } else { //Non serialized, use the user's retest/reinspect checkbox setting.
            snTransCurr.setReworkStep(aRequest.getReinspect() ? "T" : "F");
            aRequest.setReinspect(aRequest.getReinspect());             
        }
        if (aRequest.getOpControlInspection() != null && !"".equals(aRequest.getOpControlInspection())) {
            snTransCurr.setOpControlInspection(aRequest.getOpControlInspection());
        }
        
        try {
            responseDTO = snProcDAO.saveSnTransCurr(snTransCurr);
        } catch (Throwable e) {
            e.printStackTrace();
            Exception exception = new Exception(e);
            throw exception;
        }
        currentSnsn = responseDTO.getSnTransCurrSn();
        responseDTO.setSnTransHistSn(saveTransHist(currentSnsn, snTransCurr, aRequest));
        responseDTO.setIsSuccess(true);
        return responseDTO;
    }
    
    private OperationStepDTO getNextOperation(SnProcRequestDTO aRequest, String overrideWorkOrder) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        List<OperationStepDTO> operationSteps = null;
        OperationStepDTO woOperationStep = null;
        OperationStepDTO result = new OperationStepDTO();
        
//        nextOpStepOrder = 0L;
//        nextOpStepOrderSub = 0L;
        
        if ("T".equals(snSetup.getUpdtNxtRtedOpcd())) {
            if (Objects.equals(snSetup.getDfltStockOpCode(), aRequest.getOperationCode())) {
                result.setOperationCode("IN STOCK");
            } else {
                operationSteps = snProcDAO.getNextOperations(aRequest, overrideWorkOrder);
                if (operationSteps.isEmpty()) {
                    result.setOperationCode("NOWO FOUND");
                } else {
                    woOperationStep = operationSteps.get(0);
                    if (StringHelper.isNullorEmpty(woOperationStep.getOperationCode())) {
                        result.setOperationCode("NOOP FOUND");
                    }
                }
            }
            
            if (result.getOperationCode() == null && (operationSteps != null) && (woOperationStep != null)) {
                Boolean checkOperation = (!"0".equals(aRequest.getDefectCode()));
        
                // Look for condition where the last operation was Assign, but Assign is not
                // the first sn_routing record.  This will happen where the administrator
                // has not explicitly put the "assign" code at the beginning of the routing
                // sequence.  In this case we want to just use the first
                // routing record in the sequence without advancing.                
                Boolean useFirstRecord = 
                        ((Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode()) &&
                        !Objects.equals(woOperationStep.getOperationCode(), snSetup.getDfltLabelOpCode())) ||
                        (Objects.equals(aRequest.getOperationCode(), snSetup.getDfltReAsgnOpcde()) &&
                        !Objects.equals(woOperationStep.getOperationCode(), snSetup.getDfltReAsgnOpcde())));
                
                if (useFirstRecord) {
                    result = woOperationStep;
//                    result.setStepSn(woOperationStep.getStepSn());
//                    result.setOperationCode(woOperationStep.getOperationCode());
//                    result.setStepOrder(woOperationStep.getStepOrder());
//                    result.setStepOrderSub(woOperationStep.getStepOrderSub());
                } else {
                    Boolean getNext = false;
                    result.setOperationCode("NOOP FOUND");
                    search: 
                        for (OperationStepDTO nextOperationStep : operationSteps) {
                            if (getNext) {
                                result = nextOperationStep;
//                                result = nextOperationStep.getOperationCode();
//                                nextOpStepOrder = nextOperationStep.getStepOrder();
//                                nextOpStepOrderSub = nextOperationStep.getStepOrderSub();
                                break search;                                
                            } else {
                                // Advance through the routing operation looking for the current operation
                                getNext = Objects.equals(aRequest.getOperationCode(), nextOperationStep.getOperationCode()) &&
                                        Objects.equals(aRequest.getStepOrder(), nextOperationStep.getStepOrder()) &&
                                        Objects.equals(aRequest.getStepOrderSub(), nextOperationStep.getStepOrderSub());

                                // We've found the last operation. If the "check pass fail"
                                // is on for the last operation and the last operation failed then return
                                // the last operation as the next one: keep the part at this operation.
                                if (getNext && checkOperation) {
                                    GOperation operation = operationDAO.getOperation(
                                            nextOperationStep.getOperationCode(), 
                                            aRequest.getBusinessUnit(), 
                                            userService.getParentBusinessUnit(aRequest.getBusinessUnit()));
                                    
                                    if ("T".equals(operation.getPassFail())) {
                                        result = nextOperationStep;
//                                        result = aRequest.getOperationCode();
//                                        nextOpStepOrder = aRequest.getStepOrder();
//                                        nextOpStepOrderSub = aRequest.getStepOrderSub();
                                        break search;
                                    }
                                }                                    
                            }
                        }
                }
            }
        }
        
        return result;
    }

    private String validateSNPNAssign(SnProcRequestDTO aRequest, String serialNum) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String result = "";
        Boolean gSerialAssignExists = snProcDAO.gSerialAssignExists(serialNum, 
                aRequest.getPartNumber(), aRequest.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
        
        if (!gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltReAsgnOpcde())) {
            result = " Warning: Serial Number : " + serialNum
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " Not found in G_SERIAL_ASSIGN, Cannot Reassign it.";
        } 
        if (gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = " Warning: Serial Number : " + serialNum 
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " is found in G_SERIAL_ASSIGN, Cannot Assign it.";
        }
        
        if (result.isEmpty() && "T".equals(snSetup.getSnGtrThanWoQty())) {
            Boolean isPhantomPart = itemDAO.isPhantomPart(aRequest.getPartNumber(), aRequest.getBusinessUnit());
        
            if (isPhantomPart) {
                if (snProcDAO.assignQtyExceedOrderQty(aRequest, snSetup.getDfltUnAsgnOpcde())) {
                    result = "Warning: You cannot assign more Serial Numbers than the Work Order has Ordered. " +
                            " Serial Number: " + serialNum + 
                            ", Part Number: " + aRequest.getPartNumber() +
                            ", Work Order: " + aRequest.getWorkOrder();
                }
            }
        }
        
        return result;
    }
    
    public void insertOutBoundSnDisp(SnProcRequestDTO aRequest, String serialnum, long Snsn, long gHostTransPk) throws SQLException, Exception {
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        logger.log(Level.DEBUG, "set gHostTransDisp data");
        gHostTransDisp.setTranstat("R");
        gHostTransDisp.setModuleCode("SN");
        gHostTransDisp.setQaOrderNumber(aRequest.getWorkOrder());
        gHostTransDisp.setBusinessUnit(aRequest.getBusinessUnit());
        gHostTransDisp.setSerialNum(serialnum);
        if(aRequest.getDefectCode() != null && !aRequest.getDefectCode().equals("0")) {
            if (aRequest.getNcsn() != null && aRequest.getNcsn() > 0) {
                gHostTransDisp.setDisposition("N");
            } else {
                gHostTransDisp.setDisposition("R");
            }
        } else {
            gHostTransDisp.setDisposition("A");
        }
        gHostTransDisp.setQuantity(new BigDecimal(1L));
        gHostTransDisp.setdateModified(dateUtils.getCurrentSQLDate());
        gHostTransDisp.setgHostTransPk(gHostTransPk);
        logger.log(Level.DEBUG, "save gHostTransDisp data");
        inspectionDAO.saveGHostTransDisp(gHostTransDisp);
    }
    
    public long saveTransHist(long currentSnsn, SnTransCurr snTransCurr, SnProcRequestDTO aRequest) throws Exception{
        try{
            SnTransHist snTransHist = new SnTransHist();
            PropertyHelper.copyProperties(snTransCurr, snTransHist);
            snTransHist.setOperation(aRequest.getOperationCode());
            snTransHist.setOpcodeRevision(aRequest.getOpCodeRevision());
            snTransHist.setDefectnum(aRequest.getDefectCode());
            snTransHist.setDefectQty(aRequest.getDefectQty());
            snTransHist.setRetestInsp(aRequest.getReinspect() != null && aRequest.getReinspect() ? "T" : "F");
            snTransHist.setAttachmentGrp(aRequest.getAttachmentGrp());
            snTransHist.setIsAttachmentRevised(aRequest.isIsAttachmentRevised() ? "T" : "F");
            snTransHist.setFailureSn(aRequest.getFailureSn());
            snTransHist.setFailureGrouping(aRequest.getFailureGrouping());
            snTransHist.setFailureParent(aRequest.getFailureParent());
            snTransHist.setInspectPartRevision(aRequest.getInspectionPartRev());
            snTransHist.setSnPopupType(aRequest.getSnPopupType());
            snTransHist.setCustomPopRevision(aRequest.getCustomPopupRevision());
            snTransHist.setComponent(aRequest.getComponentPart());
            snTransHist.setDateCode(aRequest.getDateCode());
            snTransHist.setHeatCode(aRequest.getHeatCode());
            snTransHist.setLotCode(aRequest.getLotCode());
            snTransHist.setTraceCode(aRequest.getTraceCode());
            snTransHist.setOperresp(aRequest.getOperator());  
            snTransHist.setDesignate(aRequest.getDesignate());
            snTransHist.setCompvend(aRequest.getCompVend());
            snTransHist.setSiteCode(aRequest.getSiteCode());
            snTransHist.setPartRev(aRequest.getPartRevision());
            snTransHist.setNextOperation(snTransCurr.getNextOperation());
            snTransHist.setNextOperationStepOrder(snTransCurr.getNextOperationStepOrder());
            snTransHist.setNextOperationStepOrderSub(snTransCurr.getNextOperationStepOrderSub());
            /**
             * The revision has to be always 1 since this is a new insertion into SN_TRANS_HIST table.
             */
            snTransHist.setRevision(1L);
            snTransHist.setLineQty(0L); //TODO : Buy off Quantity NC was not developed for GE. Hence defaulting it to Zero.
            if (aRequest.getOpControlInspection() != null && !"".equals(aRequest.getOpControlInspection())) {
                snTransHist.setOpControlInspection(aRequest.getOpControlInspection());
            }
            
            long mtsn = memoService.saveMemo("SN", aRequest.getBusinessUnit(), aRequest.getResultsMemo(), 0L);
            snTransHist.setTransHistMtsn(mtsn);
            long histSnsn = snProcDAO.saveSnTransHist(snTransHist);
            return histSnsn;
//        .. if snProcDAO.saveSnTransHist succesful, need to implement these new calls
/*            
            if(histSnsn != 0){
                if("SN".equals(aRequest.getTransactionType())){
                    if(requestDTO.getToolNum() != null && requestDTO.getToolNum().size() > 0){
                        for(String toolNum : requestDTO.getToolNum()){
                            toolUsageService.updateToolUsageSN(histSnsn, aRequest.getBusinessUnit(), toolNum);
                        }
                    }

                    if(requestDTO.getOperationCustomPopupDTO() != null){
                        saveOperationCustomPopup(snTransCurr.getSnsn(), snTransCurr.getBusinessUnit(), requestDTO.getOperationCustomPopupDTO());
                    }
                    else if(requestDTO.getSnDefectPopupDTO() != null){
                        saveSnDefectPopup(histSnsn, snTransCurr.getBusinessUnit(), requestDTO.getSnDefectPopupDTO());
                    }

                    if(requestDTO.getSpecialInstructions() != null){
                        saveSnTransSpecInstRel(histSnsn, snTransCurr.getRevision(), snTransCurr.getBusinessUnit(), requestDTO.getSpecialInstructions());
                    }

                    if(snTransCurr.getNcsn() != null){
                        Nonconform nonconform = nonconformanceDAO.getNonconformance(snTransCurr.getNcsn(), snTransCurr.getBusinessUnit());
                        if(nonconform != null && (nonconform.getModLinkSn() == null || nonconform.getModLinkSn() == 0)){
    //                    ... update nonconform object,
                            nonconform.setModLinkSn(histSnsn);
                            nonconform.setModLinkFrom("SN");
                            //                  ... save to database
                            nonconformanceDAO.saveNonconformance(nonconform);
                        }
                    }
                }
            }
        */
        }
        catch(Throwable e){
            throw e;
        }

    }
    public BigDecimal quantityToAddOrRemoveForIp(String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit, Boolean isPass) throws Exception{
        
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if(null == serialNum){// non serialzed
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if(isPass){
                if(snTransHist == null){
                    //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
                else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            } else {
                if(snTransHist == null ){
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously passed, decrement accepted qty by 1
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
            }
        }
        else{// serialized
                SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
                if(isPass){
                    if(snTransHist == null){
                            //When passing first inspection, increment accepted qty by 1
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    }else if (snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                            //When passing re inspection which is previously passed, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                        //When passing re inspection which is previously failed, increment accepted qty by 1
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){

                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    }
                } else {
                    if(snTransHist == null ){
                        //When failing first inspection, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                        //When failing re inspection which is previously passed, decrement accepted qty by 1
                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                        //When failing re inspection which is previously failed, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                        //When failing re inspection which is previously failed, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }
                }
            }
        return quantityToUpdate;
    }

    public BigDecimal quantityToAddOrRemove(String workOrder, String operation, Long stepOrder, Long stepOrderSub, List<String> serialNumList, String businessUnit, Boolean isPass) throws Exception{
        
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if(null == serialNumList  || serialNumList.isEmpty() ){// non serialzed
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if(isPass){
                if(snTransHist == null){
                    //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
                else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            } else {
                if(snTransHist == null ){
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously passed, decrement accepted qty by 1
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
            }
        }
        else{// serialized
            for(String serialNum: serialNumList){
                SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
                    if(isPass){
                        if(snTransHist == null){
                                //When passing first inspection, increment accepted qty by 1
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        }else if (snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                                //When passing re inspection which is previously passed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When passing re inspection which is previously failed, increment accepted qty by 1
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        }
                    } else {
                        if(snTransHist == null ){
                            //When failing first inspection, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                            quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously passed, decrement accepted qty by 1
                            quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously failed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously failed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }
                    }
                }
            }
        return quantityToUpdate;
    }
    
    public BigDecimal quantityToAddOrRemoveAsAccepedOrScrap(String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit, Boolean isPass) throws Exception{
        
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if(null == serialNum  || serialNum.isEmpty() ){// non serialzed
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if(isPass){
               if(snTransHist == null){
                    //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
                else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            } else {
                if(snTransHist == null ){
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously passed, decrement accepted qty by 1
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                            //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
            }
        }
        else{// serialized
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
            if(isPass){
                if(snTransHist == null){
                        //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if (snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                        //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){

                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            } else {
                if(snTransHist == null ){
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously passed, decrement accepted qty by 1
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("T") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }else if(snTransHist.getRetestInsp().equalsIgnoreCase("F") && (snTransHist.getDefectnum() != null || !snTransHist.getDefectnum().equals("0"))){
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
            }
        }
        return quantityToUpdate;
    }
    
    public long getNextFailureSn(String businessUnit){
        return snProcDAO.getNextFailureSn(businessUnit);
    }
}
