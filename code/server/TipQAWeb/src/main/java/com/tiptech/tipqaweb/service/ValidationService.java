/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqaweb.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqaweb.enums.ValidationType;
import com.tiptech.tipqaweb.util.ResultAndMessage;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service
@Scope("singleton")
public class ValidationService {
    private static final String WARNING = "WARNING: ";
    private static final String ERROR = "ERROR: ";
    private static final String NOT_FOUND = "The %s, %s, could not be found.";
    private static final String REQUIRED = "The %s field requires a value.";
  
    @Autowired
    private DefectCodesDAO defectCodesDAO;
    @Autowired
    private FactoryDAO factoryDAO;
    @Autowired
    private ItemDAO itemDAO;  
    @Autowired
    private OperationDAO operationDAO;    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    @Autowired
    private UserService userService;
    

    private boolean commonValidate(String value, ValidationType aValidationType) {
        if (aValidationType.equals(ValidationType.Off)) {
            return true;
        } else {
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(value) || value.isEmpty())) {
                return true;
            } else {
                return false;
            }
        }
    }
    
    public ResultAndMessage validatePart(String aPartNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        
        if (commonValidate(aPartNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aPartRecord) && aPartNumber.equals(aPartRecord.getPartNumber()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part number", aPartNumber);
            }            
        }
        
        return resultPair;
    }

    public ResultAndMessage validateFactory(String aFactory, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aFactory, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GFactoryCode aFactoryRecord = factoryDAO.getFactory(aFactory, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aFactoryRecord) && aFactory.equals(aFactoryRecord.getFactoryCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "factory code", aFactory);
            }            
        }
        
        return resultPair;    
    }

    public PartNumberValidationResponseDTO validatePartNumber(String partNumber, String businessUnit, String masterBusinessUnit) {
        PartNumberValidationResponseDTO partNumberValidationResponseDTO = new PartNumberValidationResponseDTO();
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnit, masterBusinessUnit);
        if (gItemMaster == null) {
            partNumberValidationResponseDTO.setIsValid(false);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
        } else {
            partNumberValidationResponseDTO.setIsValid(true);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
            partNumberValidationResponseDTO.setTraceBySerialNumber(gItemMaster.getTraceBySerialNumber());
            partNumberValidationResponseDTO.setTraceByHeatCode(gItemMaster.getTraceByHeatCode());
            partNumberValidationResponseDTO.setTraceByLotCode(gItemMaster.getTraceByLotCode());
        }
        return partNumberValidationResponseDTO;
    }

    public ResultAndMessage validateWorkOrder(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GWorkOrders aRecord = workOrderDAO.getGWorkOrder(value, aBusinessUnit);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getWorkOrder()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work order", value);
            }            
        }
        
        return resultPair;
    }

    public ResultAndMessage validateOperation(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GOperation aRecord = operationDAO.getOperation(value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));            
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getOperationCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "operation code", value);
            }            
        }
        
        return resultPair;
    }

    public ResultAndMessage validateDefectCode(String moduleType, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GDefectCodes aRecord = defectCodesDAO.getDefectCode(moduleType, value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));            
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getDefectCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "defect code", value);
            }            
        }
        
        return resultPair;
    }
    
    private String constructFailMessage(ValidationType aValidationType, String aField, String aValue) {
        String result;
        
        if (aValidationType.equals(ValidationType.Lookup)) {
            result = WARNING;
        } else {
            result = ERROR;
        }

        if (aValidationType.equals(ValidationType.NullAllow)) {
            result += String.format(REQUIRED, aField);
        } else {
            result += String.format(NOT_FOUND, aField, aValue);
        } 
        
        return result;
    }
    
}
