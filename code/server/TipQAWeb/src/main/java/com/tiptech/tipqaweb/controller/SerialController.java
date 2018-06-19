package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SerialDispositionRequestDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignRequestDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignResponse;
import com.tiptech.tipqaservices.service.SerialService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "SerialController")
public class SerialController {
    
    final static Logger logger = LogManager.getLogger(SerialController.class);
    
    @Autowired
    private SerialService serialService;
    
    @RequestMapping(value = "serial/dispositionFail", method = RequestMethod.PUT)
    public SerialListResponseDTO serialDispositionValidation ( @RequestBody SerialDispositionRequestDTO req ) {
        SerialListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = serialService.serialDispositionValidation( req );
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "serial/updateGSerialAssign", method = RequestMethod.PUT)
    public updateGSerialAssignResponse updateGSerialAssign ( @RequestBody updateGSerialAssignRequestDTO req ) {
        updateGSerialAssignResponse response = null;
        try {
            response = serialService.updateGSerialAssign(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new updateGSerialAssignResponse();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
