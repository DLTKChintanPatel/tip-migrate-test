/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaweb.dto.BaseDTO;
import com.tiptech.tipqaweb.enums.ValidationType;
import com.tiptech.tipqaweb.util.ResultAndMessage;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;

/**
 *
 * @author rjw
 */
public class SnProcService {
    @Autowired
    private SnProcDAO snProcDAO;
    @Autowired
    private OperationDAO operationDAO;
    @Autowired
    private ValidationService validationService;
    @Autowired
    private UserService userService;
       
    private SnSetup snSetup;
    private Boolean inspectionOperation;
    private GBusinessUnit gBusinessUnit;
    private Boolean activateOutSnAssignments;
    private Boolean activateOutboundTestInsp;
    long nextOpStepOrder = 0L;
    long nextOpStepOrderSub = 0L;

    public BaseDTO executeSnProc(SnProcRequestDTO aRequest) throws SQLException {        
        BaseDTO responseDTO = new BaseDTO();
        initializeSetup(aRequest);
        
        if (!validateSnProcData(aRequest)) {
            responseDTO.setMessage(aRequest.getMessage());
            return responseDTO;
        }
        
        insertOutBoundSnHeader(aRequest);
        
        try {
            if (!processSerialNumber(aRequest)) {
                responseDTO.setMessage(aRequest.getMessage());                
                return responseDTO;
            }
        } catch (Exception ex) {
            Logger.getLogger(SnProcService.class.getName()).log(Level.SEVERE, null, ex);
        }
                
        //TODO: rjw - Fill out responseDTO
        responseDTO.setMessage("*** TODO: executeSnProc response ***");
        return responseDTO;        
    }
    
    private void initializeSetup(SnProcRequestDTO aRequest){
        snSetup = snProcDAO.getSnSetup(aRequest.getBusinessUnit());
        BusinessUnitDAO businessUnitDAO = new BusinessUnitDAO();
        gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());
        activateOutSnAssignments = Objects.equals(gBusinessUnit.getActivateOutSnAssignments(), "T");
        activateOutboundTestInsp = Objects.equals(gBusinessUnit.getActivateOutboundIpInspect(), "T");
        inspectionOperation = snProcDAO.getInspectionOperation(aRequest);
    }

    private Boolean validateSnProcData (SnProcRequestDTO aRequest) {
        ResultAndMessage resultPair;
        boolean result = true;
        String tempMessage = "";
        ValidationType validation;

        //Validate Work Order
        if (Objects.equals("V", snSetup.getWoValidate()) && (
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
        
    private void insertOutBoundSnHeader(SnProcRequestDTO aRequest){
        if (activateOutboundTestInsp && inspectionOperation && Objects.equals(aRequest.getTransactionType(), "SNTI")) {
            //TODO: rjw - Fill out stub method for SNTI headers, uUtilsSnProc.OutBoundSNHeader
        }
    }

    private boolean processSerialNumber(SnProcRequestDTO aRequest) throws Exception{        
        SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()));
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();
            PropertyHelper.copyProperties(aRequest, snTransCurr);
        }

        String nextOp = getNextOperation(aRequest, snTransCurr.getWorkOrder());        
        
        snProcDAO.saveSnTransCurr(snTransCurr);
        return true;
    }
    
    private String getNextOperation(SnProcRequestDTO aRequest, String overrideWorkOrder) {
        List<GWorkOrderOperationSteps> operationSteps = null;
        GWorkOrderOperationSteps woOperationStep = null;
        String result  = "";        
        nextOpStepOrder = 0L;
        nextOpStepOrderSub = 0L;
        
        if (Objects.equals("T", snSetup.getUpdtNxtRtedOpcd())) {
            if (Objects.equals(snSetup.getDfltStockOpCode(), aRequest.getOperationCode())) {
                result = "IN STOCK";
            } else {
                operationSteps = snProcDAO.getNextOperations(aRequest, overrideWorkOrder);
                if (operationSteps.isEmpty()) {
                    result = "NOWO FOUND";
                } else {
                    woOperationStep = operationSteps.get(0);
                    if (StringHelper.isNullorEmpty(woOperationStep.getOperationCode())) {
                        result = "NOOP FOUND";
                    }
                }
            }
            
            if (result.isEmpty() && (operationSteps != null) && (woOperationStep != null)) {
                Boolean checkOperation = (!Objects.equals("0", aRequest.getDefectNum()));
        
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
                    nextOpStepOrder = woOperationStep.getStepOrder();
                    nextOpStepOrderSub = woOperationStep.getStepOrderSub();
                } else {
                    Boolean getNext = false;
                    result = "NOOP FOUND";
                    search: 
                        for (GWorkOrderOperationSteps nextOperationStep : operationSteps) {
                            if (getNext) {
                                result = nextOperationStep.getOperationCode();
                                nextOpStepOrder = nextOperationStep.getStepOrder();
                                nextOpStepOrderSub = nextOperationStep.getStepOrderSub();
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
                                    
                                    if (Objects.equals("T", operation.getPassFail())) {
                                        result = aRequest.getOperationCode();
                                        nextOpStepOrder = aRequest.getStepOrder();
                                        nextOpStepOrderSub = aRequest.getStepOrderSub();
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

    
//    private Boolean historySn(SerialNumberDTO serialNumberDTO) {
//        return true;
//    }
}
