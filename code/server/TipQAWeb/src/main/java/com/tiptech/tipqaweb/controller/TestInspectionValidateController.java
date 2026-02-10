// LINT_TAG 40360A5CAD96E13199B46F44741A4CA2A31A80F67492FEFF8C5B078D52A44F68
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
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "TestInspectionValidateController")
public class TestInspectionValidateController {

    final static Logger logger = LogManager.getLogger(TestInspectionValidateController.class);

    @Autowired
    TestInspectValidateService testInspectValidateService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "testInspectValidate/validateTestInspect", method = RequestMethod.PUT)
    public TestInspectValidationResponseDTO testInspectList(@RequestBody TestInspectValidationRequestDTO request) {
        TestInspectValidationResponseDTO response = new TestInspectValidationResponseDTO();
        response.setValidated(false);

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = testInspectValidateService.validateTestInspect(request);

                    // Ensure response is never null
                    if (response == null) {
                        logger.error("Service returned null response");
                        response = new TestInspectValidationResponseDTO();
                        response.setMessage("Validation service returned null response");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        response.setValidated(false);
                    }
                } else {
                    logger.warn("Request validation failed");
                    response.setMessage("Invalid request parameters");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setValidated(false);
                }
            } else {
                logger.warn("User does not have access to menu: SNfrmSnTestInsp5");
                response.setMessage("Unauthorized Access");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setValidated(false);
            }
        } catch (Throwable e) {
            logger.error("Exception in validateTestInspect: " + e.getMessage(), e);
            response = new TestInspectValidationResponseDTO();
            response.setMessage(e.getMessage() != null ? e.getMessage() : "An error occurred during validation");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValidated(false);
        }

        return response;
    }
}
