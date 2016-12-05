//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectValidationRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectValidateService {

    final static Logger logger = LogManager.getLogger(TestInspectValidateService.class);  
    
    public TestInspectValidationResponseDTO validateTestInspect(TestInspectValidationRequestDTO requestDTO)  throws SQLException {
        return null; //placeholder.
    }
    
    public TestInspectValidationDTO checkFailureNc(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, List<String> serialNums, List<TestInspectComponentsDTO> components) {
        return null; //placeholder.
    }
    
    public TestInspectValidationDTO forceClassKQaNC(String partNumber, String operationCode, String businessUnit, Long thresholdLimit, List<String> serialNums, List<String> refDesignators) {
        return null; //placeholder.
    }
    
    public TestInspectValidationDTO ForceExcessiveDeliddingNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components) {
        return null; //placeholder.
    }
    
    public TestInspectValidationDTO ForceExcessiveReworkNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components) {
        return null; //placeholder.
    }
    
}
