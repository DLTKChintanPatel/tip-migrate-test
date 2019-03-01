// LINT_TAG C7F48B1809CBC7D1E9B78611C75A09763E9125F36AD1FA4C4E4742F6284163B
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.TestInspectValidationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.service.TestInspectValidateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;

@Controller(value = "TestInspectionValidateController")
public class TestInspectionValidateController {

    final static Logger logger = LogManager.getLogger(TestInspectionValidateController.class);

    @Autowired
    TestInspectValidateService testInspectValidateService;

    @RequestMapping(value = "testInspectValidate/validateTestInspect", method = RequestMethod.PUT)
    public TestInspectValidationResponseDTO testInspectList(@RequestBody TestInspectValidationRequestDTO request) {
        TestInspectValidationResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectValidateService.validateTestInspect(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectValidationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
