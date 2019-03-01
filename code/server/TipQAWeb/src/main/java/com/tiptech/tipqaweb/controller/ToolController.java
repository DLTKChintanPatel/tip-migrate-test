// LINT_TAG B6CB8A7F759A750DED9F0F922882316F47CFD9729A970CE5371747F03C9C4825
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
import org.springframework.web.bind.annotation.RestController;
@RestController(value = "ToolController")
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
