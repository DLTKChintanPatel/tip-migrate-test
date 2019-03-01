// LINT_TAG 676668B3C93C19FC95AD9859E168C707CB463EFF67AF61ABCB298110DB8E7145
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.service.StandardRemarkService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;

@Controller(value = "StandardRemarkController")
public class StandardRemarkController {
    
    final static Logger logger = LogManager.getLogger(StandardRemarkController.class);
    
    @Autowired
    StandardRemarkService standardRemarkService;
    
    @RequestMapping(value = "/getStandardRemarks", method = RequestMethod.PUT)
    public StandardRemarkResponseDTO findPersonOrApprGrp(@RequestBody StandardRemarkRequestDTO request) {
        StandardRemarkResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = standardRemarkService.getStandardRemarks(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardRemarkResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
