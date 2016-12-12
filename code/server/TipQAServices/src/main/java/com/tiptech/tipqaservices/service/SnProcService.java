package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.OperationStepDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
       
    private SnSetup snSetup;
    private Boolean inspectionOperation;    
    private Boolean activateOutboundTestInsp;
    private GBusinessUnit gBusinessUnit;
    long nextOpStepOrder = 0L;
    long nextOpStepOrderSub = 0L;
    private Boolean activateOutSnAssignments;

    public BaseDTO executeSnProc(SnProcRequestDTO aRequest) throws SQLException {        
        BaseDTO responseDTO = new BaseDTO();
        initializeSetup(aRequest);
        
        //JPC 4/13/16 ID#32344 Per review with jmw at this point there is nothing the web user can do if a validation fails here.  
        // Plus all this data that is checked except defect code from NC is from Proficy. 
//        if (!validateSnProcData(aRequest)) {
//            responseDTO.setMessage(aRequest.getMessage());
//            return responseDTO;
//        }
        
        insertOutBoundSnHeader(aRequest);
        
        try {
            if (!processSerialNumber(aRequest)) {
                responseDTO.setMessage(aRequest.getMessage());                
                return responseDTO;
            }
        } catch (Throwable ex) {
            ex.printStackTrace();
            responseDTO.setMessage(ex.toString());
            Logger.getLogger(SnProcService.class.getName()).log(Level.SEVERE, null, ex);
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

        GOperation gOperation = snProcDAO.getOperationCode(aRequest.getOperationCode(), aRequest.getBusinessUnit());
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
    private void insertOutBoundSnHeader(SnProcRequestDTO aRequest){
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        /*
        if (activateOutboundTestInsp && inspectionOperation && "SNTI".equals(aRequest.getTransactionType())) {
            //TODO: rjw - Fill out stub method for SNTI headers, uUtilsSnProc.OutBoundSNHeader
        }
        */
    }

    private boolean processSerialNumber(SnProcRequestDTO aRequest) throws Exception{        
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String result;
//        String nextOp;
        Long assetId = 0L;
        SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()));
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();
            PropertyHelper.copyProperties(aRequest, snTransCurr);
        }

        OperationStepDTO nextOp = getNextOperation(aRequest, snTransCurr.getWorkOrder());
        if (Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = validateSNPNAssign(aRequest);
            if (!result.isEmpty()) {
                aRequest.setMessage(result);
                return false;
            }
            
            if (snProcDAO.isAssetManaged(aRequest)) {
                assetId = snProcDAO.getAssetId(aRequest);
                if (assetId == 0) {
                    aRequest.setMessage("Warning: Unable to generate a random Asset Number due to "
                            + "the upper and lower limits being too restrictive. " 
                            + " Please adjust your limits in the Business Unit Maintenance Screen."
                            + " Serial Number: " + aRequest.getSerialnum()
                            + " Part Number: " + aRequest.getPartNumber()
                            + " Business Unit: " + aRequest.getBusinessUnit()
                            + aRequest.getMessage());
                    return false;
                }
            }
            
            long revision = snProcDAO.getMaxRev(aRequest);
            GSerialAssign serialAssign = snProcDAO.getGSerialAssign(aRequest);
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
        
        try {
            snProcDAO.saveSnTransCurr(snTransCurr, aRequest);
        } catch (Throwable e) {
            e.printStackTrace();
            Exception exception = new Exception(e);
            throw exception;
        }
            
        return true;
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

    private String validateSNPNAssign(SnProcRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String result = "";
        Boolean gSerialAssignExists = snProcDAO.gSerialAssignExists(aRequest.getSerialnum(), 
                aRequest.getPartNumber(), aRequest.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
        
        if (!gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltReAsgnOpcde())) {
            result = " Warning: Serial Number : " + aRequest.getSerialnum() 
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " Not found in G_SERIAL_ASSIGN, Cannot Reassign it.";
        } 
        if (gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = " Warning: Serial Number : " + aRequest.getSerialnum() 
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " is found in G_SERIAL_ASSIGN, Cannot Assign it.";
        }
        
        if (result.isEmpty() && "T".equals(snSetup.getSnGtrThanWoQty())) {
            Boolean isPhantomPart = itemDAO.isPhantomPart(aRequest.getPartNumber(), aRequest.getBusinessUnit());
        
            if (isPhantomPart) {
                if (snProcDAO.assignQtyExceedOrderQty(aRequest, snSetup.getDfltUnAsgnOpcde())) {
                    result = "Warning: You cannot assign more Serial Numbers than the Work Order has Ordered. " +
                            " Serial Number: " + aRequest.getSerialnum() + 
                            ", Part Number: " + aRequest.getPartNumber() +
                            ", Work Order: " + aRequest.getWorkOrder();
                }
            }
        }
        
        return result;
    }
}
