/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.SerialNumberDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
//import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaweb.dto.BaseDTO;
import com.tiptech.tipqaweb.enums.ValidationType;
import com.tiptech.tipqaweb.util.ResultAndMessage;
import java.sql.SQLException;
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
        
        for (SerialNumberDTO serialNumberDTO: aRequest.getSerialNumberList()) {
            try {
                if (!processSerialNumber(aRequest, serialNumberDTO)) {
                    responseDTO.setMessage(aRequest.getMessage());                
                    return responseDTO;
                }
            } catch (Exception ex) {
                Logger.getLogger(SnProcService.class.getName()).log(Level.SEVERE, null, ex);
            }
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

    private boolean processSerialNumber(SnProcRequestDTO aRequest, SerialNumberDTO serialNumberDTO) throws Exception{
        if (moveSn(serialNumberDTO)) {
            if (!validateSerialNumberData(aRequest, serialNumberDTO)) {
                return false;
            }
            
            SnTransCurr snTransCurr = snProcDAO.getSnTransCurr(aRequest, serialNumberDTO);
            if (snTransCurr == null) {
                snTransCurr = new SnTransCurr();                
            }
            
            snProcDAO.saveSnTransCurr(snTransCurr);
        }
        return true;
    }

    private Boolean validateSerialNumberData (SnProcRequestDTO aRequest, SerialNumberDTO serialNumberDTO) {
        ResultAndMessage resultPair;
        boolean result = true;
        String tempMessage = "";
        
        //Validate part number
        ValidationType validation = ValidationType.fromString(snSetup.getPnValidate());
        resultPair = validationService.validatePart(serialNumberDTO.getPartNumber(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        if (!result) {
           tempMessage = "Record not saved due to the following validation problems: " 
                   + System.lineSeparator() + tempMessage;
           aRequest.setMessage(tempMessage);
        }
        
        return result;        
    }
    
    private Boolean moveSn(SerialNumberDTO serialNumberDTO) {
        //TODO: rjw - may need to add IsDbStrValid when we get to interfaces
        //  but for calls from NC/IP they would have already been validated.
        //  see uUtilsSnProc.MoveSN - pn_validate, operation_validate, 
        //      wo_validate, employee_validate, defect_validate
        return true;
    }
    
    private Boolean historySn(SerialNumberDTO serialNumberDTO) {
        return true;
    }
}
