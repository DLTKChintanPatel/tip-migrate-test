// LINT_TAG 3ECA43961A9EE8F6C796DE2F95D35B9E387B90D1110E99CC0F71918405D1C57B
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormAssetNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.service.LookupService;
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
    
    @Autowired
    LookupService lookupService;
    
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
    
    @RequestMapping(value = "/tools/validateToolNumberWithStatus", method = RequestMethod.PUT)
    public FindFormAssetNumberResponseDTO validateToolNumberWithStatus(@RequestBody FindFormAssetNumberRequestDTO requestDTO) throws Exception {
        FindFormAssetNumberResponseDTO responseDTO = null;
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = lookupService.validateToolNumber(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new FindFormAssetNumberResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }
}
