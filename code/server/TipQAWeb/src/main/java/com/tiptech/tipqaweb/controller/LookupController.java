/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.service.LookupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "LookupController")
public class LookupController {
    
    final static Logger logger = LogManager.getLogger(LookupController.class);
    
    @Autowired
    private LookupService lookupService;
    
    @RequestMapping(value = "/find/partNumberList", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO findPartNumbers(@RequestBody FindPartNumberRequestDTO req) throws Exception{
        FindPartNumberResponseDTO response = null;
        try {    
            response = lookupService.findPartNumberList(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
