/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.UserPreferenceRequestDTO;
import com.tiptech.tipqaservices.dto.UserPreferenceResponseDTO;
import com.tiptech.tipqaservices.service.UserPreferenceService;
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
 * @author Anand
 */
@Controller(value = "UserPreferenceController")
public class UserPreferenceController {
    final static Logger logger = LogManager.getLogger(GUserSettings.class);
    
    @Autowired
    private UserPreferenceService userPreferenceService;
    
    @RequestMapping(value = "/web/getUserPreferences", method = RequestMethod.PUT)
    public @ResponseBody UserPreferenceResponseDTO getUserPreferences(@RequestBody UserPreferenceRequestDTO req){
        UserPreferenceResponseDTO response = new UserPreferenceResponseDTO();
        try {    
            response = userPreferenceService.getUserPreferences(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new UserPreferenceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/web/setUserPreferences", method = RequestMethod.PUT)
    public @ResponseBody UserPreferenceResponseDTO setUserPreferences(@RequestBody UserPreferenceRequestDTO req){
        UserPreferenceResponseDTO response = new UserPreferenceResponseDTO();
        try {    
            boolean result = userPreferenceService.setUserPreferences(req);
            if (result == false) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("The UserPreference Update was not successfull");
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
}
