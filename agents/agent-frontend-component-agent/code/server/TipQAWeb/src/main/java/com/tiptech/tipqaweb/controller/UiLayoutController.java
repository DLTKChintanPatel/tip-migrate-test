// LINT_TAG 5ACE83E22ED9D871766E32A1FA6271AF045AB13DAD4B8014F4B54EB1F43AEF1A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LoadLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutResponseDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutResponseDTO;
import com.tiptech.tipqaservices.service.UiLayoutService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "UiLayoutController")
public class UiLayoutController {

    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.UiLayoutController.class);

    @Autowired
    UiLayoutService uiLayoutService;

    @RequestMapping(value = "/uiLayout/loadLayout", method = RequestMethod.PUT)
    public LoadLayoutResponseDTO loadLayout(@RequestBody LoadLayoutRequestDTO request) {
        LoadLayoutResponseDTO response = null;
        //this end-point is being called from base component
        try {
            if (request != null && request.validate()) {
                response = uiLayoutService.loadUILayout(request);
//            if(response.getLayoutObject() == null){
//                response.setMessage("No layout found in database."); 
//            }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoadLayoutResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/uiLayout/saveLayout", method = RequestMethod.PUT)
    public SaveLayoutResponseDTO saveLayout(@RequestBody SaveLayoutRequestDTO request) {
        SaveLayoutResponseDTO response = null;
        //this end-point is being called from base component
        try {
            if (request != null && request.validate()) {
                response = uiLayoutService.saveUILayout(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLayoutResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
