//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.OperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.OperationCodeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "OperationCodeController")
public class OperationCodeController {
    
    final static Logger logger = LogManager.getLogger(OperationCodeController.class);
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @RequestMapping(value = "/getOperationCode", method = RequestMethod.PUT)
    public OperationCodeResponseDTO getOperationCode(@RequestBody OperationCodeRequestDTO request){
        OperationCodeResponseDTO operationCodeResponseDTO = null;
        try {
            if (request != null && request.validate()) {
                operationCodeResponseDTO = operationCodeService.getOperationCode(request.getOperation(), request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            operationCodeResponseDTO = new OperationCodeResponseDTO();
            operationCodeResponseDTO.setMessage(e.getMessage());
            operationCodeResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return operationCodeResponseDTO;
    }
    
    
}
