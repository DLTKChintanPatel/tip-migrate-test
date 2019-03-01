// LINT_TAG D918D2CB344BF21E7FCC86F388BAFDE636343D153786464CFF593162AFE1420B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.common;

import com.tiptech.tipqadatamodel.dto.FindFormNCRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FindFormNCResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormWorkCenterResponseDTO;
import com.tiptech.tipqaservices.service.LookupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "LookUpControllerAPI")
public class LookUpController {
    
    final static Logger logger = LogManager.getLogger(LookUpController.class);

    @Autowired
    private LookupService lookupService;
    
    @RequestMapping(value = "/api/find/getNonconformanceList", method = RequestMethod.PUT)
    public FindFormNCResponseDTO getNonconformanceList(@RequestBody FindFormNCRequestDTO req) {
        FindFormNCResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = lookupService.getNonconformanceList(req);
            }


        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormNCResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/api/find/getWorkCenterList", method = RequestMethod.PUT)
    public FindFormWorkCenterResponseDTO getWorkCenterList(@RequestBody FindFormWorkCenterRequestDTO req) {
        FindFormWorkCenterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = lookupService.getWorkCenterList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormWorkCenterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
