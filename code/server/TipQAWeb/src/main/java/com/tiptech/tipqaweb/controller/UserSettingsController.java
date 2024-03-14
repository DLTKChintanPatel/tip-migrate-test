// LINT_TAG 2528C897717B19B2D2F8405A5DC4A136317892BDE8F8D54D194D95337645C3C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsGenericRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsResponseDTO;
import com.tiptech.tipqaservices.service.UserSettingsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Anand
 */
@RestController(value = "UserSettingsController")
public class UserSettingsController {

    final static Logger logger = LogManager.getLogger(GUserSettings.class);

    @Autowired
    private UserSettingsService userSettingsService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/web/getUserPreferences", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getUserPreferences(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is being called from app.component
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
        //this end-point is being called from app.component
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
    
    @RequestMapping(value = "web/getMRUItems", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getMRUItems(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is being called from app.component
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
        //this end-point is being called from app.component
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = userSettingsService.getSfeSessionVars(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    boolean result = userSettingsService.setSfeSessionVars(req);
                    if (result == false) {
                        response = new UserSettingsResponseDTO();
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        response.setMessage("The UserPreference Update was not successful");
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/web/getUserFavorites", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO getUserFavorites(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is being called from app component
        try {
            if (req != null && req.validate()) {
                return userSettingsService.getUserFavorites(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/web/setUserFavorites", method = RequestMethod.PUT)
    public @ResponseBody
    UserSettingsResponseDTO setUserFavorites(@RequestBody UserSettingsRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is being called from app component
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setUserFavorites(req);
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
    
    /** 
    * Generic API to get any kind of user settings in G_USER_SETTINGS table 
    * Going forward only this generic API should be used for all the purpose 
    * instead of creating separate API for different purpose.
     * @param req
     * @return UserSettingsResponseDTO
    **/
    @RequestMapping(value = "/web/getGUserSettings", method = RequestMethod.PUT)
    public @ResponseBody UserSettingsResponseDTO getGUserSettings(@RequestBody UserSettingsGenericRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                return userSettingsService.getGUserSettings(req);
            }
        } catch (Exception e) {
            response = new UserSettingsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    /** 
    * Generic API to save any kind of user settings in G_USER_SETTINGS table. 
    * Going forward only this generic API should be used for all the purpose 
    * instead of creating separate API for different purpose
     * @param req
     * @return UserSettingsResponseDTO
    **/
    @RequestMapping(value = "/web/setGUserSettings", method = RequestMethod.PUT)
    public @ResponseBody UserSettingsResponseDTO setGUserSettings(@RequestBody UserSettingsGenericRequestDTO req) {
        UserSettingsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                boolean result = userSettingsService.setGUserSettings(req);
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

    @RequestMapping(value = "/checkWhoRespInternal", method = RequestMethod.PUT)
    public boolean checkWhoRespInternal(@RequestBody UserLoginRequestDTO request) {
        //this end-point is being called from base component
        return userSettingsService.checkWhoRespInternal(request);
    }

}
