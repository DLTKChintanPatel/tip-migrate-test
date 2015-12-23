/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
//import com.tiptech.tipqadatamodel.util.PropertyHelper;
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
    private ValidationService validationService;
       
    private SnSetup snSetup;
    private Boolean inspectionOperation;
    private GBusinessUnit gBusinessUnit;
    private Boolean activateOutSnAssignments;
    private Boolean activateOutboundTestInsp;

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
        String nextOp = "";
        String lastOpPassFail;
        

        SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()));
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();                
        }

        if (Objects.equals("0", aRequest.getDefectCode())) {
            lastOpPassFail = "P";
        } else {
            lastOpPassFail = "F";
        }
        
        if (Objects.equals("T", snSetup.getUpdtNxtRtedOpcd())) {
            if (Objects.equals(snSetup.getDfltStockOpCode(), aRequest.getOperationCode())) {
                nextOp = "IN STOCK";
            } else {
                List<GWorkOrderOperationSteps> operationSteps = snProcDAO.getNextOperation(aRequest, snTransCurr.getWorkOrder());
            }
        }
        
        snProcDAO.saveSnTransCurr(snTransCurr);
        return true;
    }
    
 

    
//    private Boolean historySn(SerialNumberDTO serialNumberDTO) {
//        return true;
//    }
}
