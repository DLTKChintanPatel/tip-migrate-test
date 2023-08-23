// LINT_TAG 99C95A67ABCF2D56B792A2C00316257FC01675F1946D6DCA8A9C3B4C5E303947
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FracasIdentifierListRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierResponseDTO;
import com.tiptech.tipqaservices.service.FracasIdentifierService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Paul
 */
@RestController(value = "FracasIdentifierController")
public class FracasIdentifierController {
    
    final static Logger logger = LogManager.getLogger(FracasIdentifierController.class);
    
    @Autowired
    private FracasIdentifierService fracasIdentifierService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "fracas/getFracasIdentifierList", method = RequestMethod.PUT)
    public FracasIdentifierListResponseDTO getFracasIdentifierList(@RequestBody FracasIdentifierListRequestDTO req) {
        FracasIdentifierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFracasIdentifier953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = fracasIdentifierService.getFracasIdentifierList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occurred : " + e.getMessage(), e);
            response = new FracasIdentifierListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "fracas/saveFracasIdentifier", method = RequestMethod.PUT)
    public FracasIdentifierResponseDTO saveFracasIdentifier(@RequestBody FracasIdentifierRequestDTO req) {
        FracasIdentifierResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmFracasIdentifier953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = fracasIdentifierService.saveFracasIdentifier(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occurred : " + e.getMessage(), e);
            response = new FracasIdentifierResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
