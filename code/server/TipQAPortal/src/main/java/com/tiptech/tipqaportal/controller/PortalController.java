/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaservices.dto.PortalSummaryResponseDTO;
import com.tiptech.tipqaservices.service.PortalService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */

@Controller
public class PortalController {
    final static Logger logger = LogManager.getLogger(PortalController.class);
  
    @Autowired
    private PortalService portalService;
    
    @RequestMapping(value = "/PortalSummary", method = RequestMethod.PUT)
    public @ResponseBody PortalSummaryResponseDTO getPortalSummary(@RequestBody PortalRequestDTO req){
        try {
            return portalService.getPortalSummary(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PortalSummaryResponseDTO response = new PortalSummaryResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    
}
