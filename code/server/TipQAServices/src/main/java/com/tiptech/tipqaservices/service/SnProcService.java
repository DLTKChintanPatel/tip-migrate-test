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
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SnCustomPopup;
import com.tiptech.tipqadatamodel.domain.SnDefectPopup;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransSpecInstRel;
import com.tiptech.tipqadatamodel.dto.OperationStepDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnDefectPopupDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqaservices.dto.OperationCustomPopupDTO;
import com.tiptech.tipqaservices.dto.SpecInstructionsDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.math.BigDecimal;
import java.sql.SQLException;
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
@Service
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
    private Boolean inspectionOperation;    
    private Boolean activateOutboundTestInsp;
    private GBusinessUnit gBusinessUnit;
    long nextOpStepOrder = 0L;
    long nextOpStepOrderSub = 0L;
    private Boolean activateOutSnAssignments;
    private Long currentSnsn;

    public SnProcResponseDTO executeSnProc(SnProcRequestDTO aRequest, Boolean insertOutbound) throws SQLException {
        SnProcResponseDTO responseDTO = new SnProcResponseDTO();
        initializeSetup(aRequest);
        
        //JPC 4/13/16 ID#32344 Per review with jmw at this point there is nothing the web user can do if a validation fails here.  
        // Plus all this data that is checked except defect code from NC is from Proficy. 
//        if (!validateSnProcData(aRequest)) {
//            responseDTO.setMessage(aRequest.getMessage());
//            return responseDTO;
//        }
                
        try{
            Boolean doOutbound = insertOutbound;
            long currHostTransPk = 0;
            for(String serialnum : aRequest.getSerialnum()){
                try {
                    responseDTO = processSerialNumber(aRequest, serialnum);
                } catch (Throwable ex) {
                    ex.printStackTrace();
                    responseDTO = new SnProcResponseDTO();
                    responseDTO.setIsSuccess(false);
                    responseDTO.setMessage(ex.toString());
                    responseDTO.setMessageType(MESSAGE_TYPE.ERROR);
                    java.util.logging.Logger.getLogger(SnProcService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                }
                if(!responseDTO.isIsSuccess()){
                    return responseDTO;
                }
                // if it's the first serialnum in the list, and insertOutbound == true call insertOutBoundSnHeader
                if(doOutbound == true){
                    currHostTransPk = insertOutBoundSnHeader(aRequest);
                    doOutbound = false;
                }
                if(insertOutbound == true){
                    insertOutBoundSnDisp(aRequest, serialnum, currentSnsn, currHostTransPk);
                }
            }
        } catch(Throwable ex){
            ex.printStackTrace();
            responseDTO.setMessage(ex.toString());
            java.util.logging.Logger.getLogger(SnProcService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
        }
        return responseDTO;
    }
    
    private void initializeSetup(SnProcRequestDTO aRequest){
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        snSetup = snSetupDAO.getSnSetup(aRequest.getBusinessUnit());
        gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());
        activateOutSnAssignments = "T".equals(gBusinessUnit.getActivateOutSnAssignments());
        activateOutboundTestInsp = "T".equals(gBusinessUnit.getActivateOutboundIpInspect());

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
    private long insertOutBoundSnHeader(SnProcRequestDTO aRequest) throws SQLException, Exception{
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String woHostOrg = "";
        if (activateOutboundTestInsp && inspectionOperation && "SNTI".equals(aRequest.getTransactionType())) {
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
            gHostTrans.setDateModified(dateUtils.getCurrentSQLDate());
//              if ("C".equals(aRequest.getInspStatus())) {
//                  gHostTrans.setDateCompleted(dateCompleted);
//              }
            gHostTrans.setInspBy(aRequest.getOperator());

            gHostTrans.setOrigLotQty(new BigDecimal(aRequest.getDateCodeQuantity()));
            gHostTrans.setQtyScrap(new BigDecimal(0L));
            gHostTrans.setQtyDestroyed(new BigDecimal(0L));

            if (aRequest.getDefectCode() != null && !aRequest.getDefectCode().equals("0")){
                if (aRequest.getNcsn() != 0){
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

    private SnProcResponseDTO processSerialNumber(SnProcRequestDTO aRequest, String serialNum) throws Exception{        
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        SnProcResponseDTO responseDTO = new SnProcResponseDTO();
        String result;
//        String nextOp;
        Long assetId = 0L;
        SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()), serialNum);
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();
            PropertyHelper.copyProperties(aRequest, snTransCurr);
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

        snTransCurr.setLastOperation(aRequest.getOperationCode());
        snTransCurr.setNextOperation(nextOp.getOperationCode());
        snTransCurr.setNextOperationStepOrder(nextOp.getOperationCode().equals("NOOP FOUND") ? 0: nextOp.getStepOrder());
        snTransCurr.setNextOperationStepOrderSub(nextOp.getOperationCode().equals("NOOP FOUND") ? 0: nextOp.getStepOrderSub());
        if (Objects.equals(true, aRequest.getAccepted())) {
            snTransCurr.setAccepted("T");
        } else {
            snTransCurr.setAccepted("F");
        }
        if ("0".equals(aRequest.getDefectCode())) {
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

        Boolean rework = serialReworkOrScrapDAO.getSerialIsRework(aRequest.getOperationCode(), aRequest.getBusinessUnit(), aRequest.getPartNumber(),
        serialNum, aRequest.getStepOrder(), aRequest.getStepOrderSub());
        snTransCurr.setReworkStep(rework ? "T" : "F");
        try {
            currentSnsn = snProcDAO.saveSnTransCurr(snTransCurr);
        } catch (Throwable e) {
            e.printStackTrace();
            Exception exception = new Exception(e);
            throw exception;
        }
        if(currentSnsn != null){
            responseDTO.getSnTransCurrSn().add(currentSnsn);
            responseDTO.getSnTransHistSn().add(saveTransHist(currentSnsn, snTransCurr, aRequest));
        }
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
            snTransHist.setOperation(snTransCurr.getLastOperation());
            snTransHist.setDefectnum(aRequest.getDefectCode());
            snTransHist.setDefectQty(aRequest.getDefectQty());
            snTransHist.setRetestInsp(aRequest.getReinspect() ? "T" : "F");

            snProcDAO.saveSnTransHist(snTransHist);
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
    
    private void saveSnDefectPopup(long snsn, String businessUnit, SnDefectPopupDTO popupDTO){
        SnDefectPopup snDefectPopup = new SnDefectPopup();
        long mtsn = memoService.saveMemo("SN", businessUnit, popupDTO.getNotes(), 0L);
        snDefectPopup.setNotesMtsn(mtsn);
        snDefectPopup.setSnsn(snsn);
        snDefectPopup.setBusinessUnit(businessUnit);
        snDefectPopup.setChamber(popupDTO.getChamber());
        snDefectPopup.setChannel(popupDTO.getChannel());
        snDefectPopup.setCycle(popupDTO.getCycle());
        snDefectPopup.setStation(popupDTO.getStation());
        snDefectPopup.setSystem(popupDTO.getSystem());
        snDefectPopup.setTemp(popupDTO.getTemp());
        snDefectPopup.setTestSet(popupDTO.getTestSet());
        snDefectPopup.setVib(popupDTO.getVib());
        snDefectPopup.setVoltage(popupDTO.getVoltage());
    }

    private void saveSnTransSpecInstRel(long snsn, long snrev, String businessUnit, List<SpecInstructionsDTO> specialInstructions){
        SnTransSpecInstRel snTransSpecInstRel = new SnTransSpecInstRel();
        for(SpecInstructionsDTO dto : specialInstructions){
             snTransSpecInstRel.setSnsn(snsn);
             snTransSpecInstRel.setSnrev(snrev);
             snTransSpecInstRel.setBusinessUnit(businessUnit);
             snTransSpecInstRel.setSpecInstSn(dto.getSpecInstSn());
             snTransSpecInstRel.setSpecInstRev(dto.getSpecInstRev());
        }
        
    }
    
    private void saveOperationCustomPopup(long snsn, String businessUnit, OperationCustomPopupDTO popupDTO){
        SnCustomPopup customPopup = new SnCustomPopup();
        customPopup.setSnsn(snsn);
        customPopup.setBusinessUnit(businessUnit);
        if(popupDTO.getDecimalFields().size() == 10){
            customPopup.setField1(popupDTO.getDecimalFields().get(0));
            customPopup.setField2(popupDTO.getDecimalFields().get(1));
            customPopup.setField3(popupDTO.getDecimalFields().get(2));
            customPopup.setField4(popupDTO.getDecimalFields().get(3));
            customPopup.setField5(popupDTO.getDecimalFields().get(4));
            customPopup.setField6(popupDTO.getDecimalFields().get(5));
            customPopup.setField7(popupDTO.getDecimalFields().get(6));
            customPopup.setField8(popupDTO.getDecimalFields().get(7));
            customPopup.setField9(popupDTO.getDecimalFields().get(8));
            customPopup.setField10(popupDTO.getDecimalFields().get(9));
        }
        if(popupDTO.getStringFields().size() == 10){
            customPopup.setField11(popupDTO.getStringFields().get(0));
            customPopup.setField12(popupDTO.getStringFields().get(1));
            customPopup.setField13(popupDTO.getStringFields().get(2));
            customPopup.setField14(popupDTO.getStringFields().get(3));
            customPopup.setField15(popupDTO.getStringFields().get(4));
            customPopup.setField16(popupDTO.getStringFields().get(5));
            customPopup.setField17(popupDTO.getStringFields().get(6));
            customPopup.setField18(popupDTO.getStringFields().get(7));
            customPopup.setField19(popupDTO.getStringFields().get(8));
            customPopup.setField20(popupDTO.getStringFields().get(9));
        }
    }
}
