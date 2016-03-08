package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqaweb.controller.IPStandardRemarkController.logger;
import com.tiptech.tipqaweb.dto.IPStandardRemarkRequestDTO;
import com.tiptech.tipqaweb.dto.IPStandardRemarkResponseDTO;
import com.tiptech.tipqaweb.dto.StandardDispRequestDTO;
import com.tiptech.tipqaweb.dto.StandardDispResponseDTO;
import com.tiptech.tipqaweb.service.StandardDispService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StandardDispController {
    final static Logger logger = LogManager.getLogger(StandardDispController.class);    

    @Autowired
    StandardDispService standardDispService;
    
    @RequestMapping(value = "/getStandardDisp", method = RequestMethod.PUT)
    public StandardDispResponseDTO getStandardDisp(@RequestBody StandardDispRequestDTO request){
        StandardDispResponseDTO response;
        try {
            response = standardDispService.getStandardDisp(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardDispResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }    
}
