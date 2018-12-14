// LINT_TAG AA04F51D427D8AD5901044C5BBA8C3336E791E35120E3F6433525A6AC467D83
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.ChCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.service.ComplaintHandlingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ComplaintHandlingController")
public class ComplaintHandlingController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private ComplaintHandlingService complaintHnadlingService;
    
    @RequestMapping(value = "/ch/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    ChCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody ChCreateAndUpdateRequestDTO req) {
        ChCreateAndUpdateRequestDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = complaintHnadlingService.createOrUpdateCh(req);
            }
        } catch (Exception e) {
            response = new ChCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/chAdmin", method = RequestMethod.PUT)
    public @ResponseBody ChPwadminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        ChPwadminResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = complaintHnadlingService.getPwadmin(req);
            }
        } catch (Exception e) {
            response = new ChPwadminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
