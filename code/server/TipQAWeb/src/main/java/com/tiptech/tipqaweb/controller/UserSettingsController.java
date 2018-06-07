// LINT_TAG E64EF22E6F3B124BE669D69939C02181957AE5256A361B799CB17018BA2F5801
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.UserSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsResponseDTO;
import com.tiptech.tipqaservices.service.UserSettingsService;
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
@Controller(value = "UserSettingsController")
public class UserSettingsController {

    final static Logger logger = LogManager.getLogger(GUserSettings.class);

    @Autowired
    private UserSettingsService userSettingsService;

    @RequestMapping(value = "/web/getUserPreferences", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getUserPreferences(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return userSettingsService.getUserPreferences(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/web/setUserPreferences", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO setUserPreferences(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setUserPreferences(req);
                if (result == false) {
                    response = new UserSettingsResponseDTO();
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setMessage("The UserPreference Update was not successfull");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getSessionVariables", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getSNSessionVariables(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return userSettingsService.getSNSessionVariables(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/setSessionVariables", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO setSNSessionVariables(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setSNSessionVariables(req);
                if (result == false) {
                    response = new UserSettingsResponseDTO();
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setMessage("The SN session variables update was not successful");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "web/getMRUItems", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getMRUItems(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return userSettingsService.getMRUItems(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "web/setMRUItems", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO setMRUItems(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setMRUItems(req);
                if (result == false) {
                    response = new UserSettingsResponseDTO();
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setMessage("The MRU Items Update was not successful");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getSessionVars", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getSessionVars(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.getSfeSessionVars(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/setSessionVars", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO setSessionVars(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setSfeSessionVars(req);
                if (result == false) {
                    response = new UserSettingsResponseDTO();
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setMessage("The UserPreference Update was not successful");
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

}
