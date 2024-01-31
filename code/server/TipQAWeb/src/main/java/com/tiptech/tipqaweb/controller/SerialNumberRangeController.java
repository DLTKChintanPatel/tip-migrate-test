// LINT_TAG B872A7716EFFA7421891A78A69B7A401C2A689FF6EC31728B9DE0A757F318BF3
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialNumbersRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialNumbersResponseDTO;
import com.tiptech.tipqaservices.service.SerialNumberRangeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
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
@RestController(value = "SerialNumberRangeController")
public class SerialNumberRangeController {
    final static Logger logger = LogManager.getLogger(SerialNumberRangeController.class);

    @Autowired
    SerialNumberRangeService serialNumberRangeService;
    
    @RequestMapping(value = "/validateSerialNumbers", method = RequestMethod.PUT)
    public @ResponseBody ValidateSerialNumbersResponseDTO validateSerialNumbers(@RequestBody ValidateSerialNumbersRequestDTO req){
        ValidateSerialNumbersResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = serialNumberRangeService.validateSerialNumbers(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ValidateSerialNumbersResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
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

    @RequestMapping(value = "/validateSerialPattern", method = RequestMethod.PUT)
    public @ResponseBody SerialNumberRangeResponseDTO validateSerialPattern(@RequestBody SerialNumberRangeRequestDTO req){
        SerialNumberRangeResponseDTO response = new SerialNumberRangeResponseDTO();
        response.setMessageCode(0);
        boolean result = true;
        try {
            if (req != null && req.validate()) {
                if (!StringHelper.isNullorEmpty(req.getSerialPattern())) {
                    result = serialNumberRangeService.serialPatternMatch(req.getSerialPattern(), req.getStartingSerial());
                }                
                if (!result) {
                    response.setMessageCode(1);
                    response.setMessageText("SN_MATCH_PATTERN");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
//            response = new SerialNumberRangeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
}
