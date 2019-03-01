// LINT_TAG 66B43B1C74C526B1F3B318390F661A9AEE5C55B66F827054C67508C1B8945922
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.service.ValidationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;
@Controller(value = "ToolController")
public class ToolController {

    final static Logger logger = LogManager.getLogger(ToolController.class);

    @Autowired
    ValidationService validationService;
    
    @RequestMapping(value = "/tools/validateToolNumberEntered", method = RequestMethod.PUT)
    public ToolNumberEnteredValidateResponseDTO validateToolNumberEntered(@RequestBody ToolNumberEnteredValidateRequestDTO requestDTO) throws Exception {
        ToolNumberEnteredValidateResponseDTO responseDTO = null;
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = validationService.validateToolNumberEntered(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new ToolNumberEnteredValidateResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }
}
