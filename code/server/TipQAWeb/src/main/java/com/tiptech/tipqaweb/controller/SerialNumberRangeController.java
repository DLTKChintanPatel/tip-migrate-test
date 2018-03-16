package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqaservices.service.SerialNumberRangeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author rjw
 */
@Controller(value = "SerialNumberRangeController")
public class SerialNumberRangeController {
    final static Logger logger = LogManager.getLogger(SerialNumberRangeController.class);

    @Autowired
    SerialNumberRangeService serialNumberRangeService;

    @RequestMapping(value = "/getSerialNumberRange", method = RequestMethod.PUT)
    public @ResponseBody SerialNumberRangeResponseDTO getSerialNumberRange(@RequestBody SerialNumberRangeRequestDTO req){
        SerialNumberRangeResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = serialNumberRangeService.getSerialNumberRange(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialNumberRangeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

}
