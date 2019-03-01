// LINT_TAG 59B2AD2755E51E51C831D5E393B7F5D0BE52372D9B0B75C5FF3878692F3C84E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqaservices.service.UtilService;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author aef
 */
@RestController(value = "UtilController")
@Scope("singleton")
public class UtilController {
    
    final static Logger logger = LogManager.getLogger(UtilController.class);
    
    @Autowired
    private UtilService utilService;
    
    @RequestMapping(value = "getCurrentDBDate", method = RequestMethod.PUT)
    public @ResponseBody
    CurrentDateResponseDTO getCurrentDBTime(){
        CurrentDateResponseDTO response = new CurrentDateResponseDTO();
        try {
            response = utilService.getCurrentDbDate();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CurrentDateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
        
    }
    
}
