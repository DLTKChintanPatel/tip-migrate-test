// LINT_TAG F9C4395BB3FAA34A01D7F01E6A66BCD112AD4A013776F5883C9758A64C300CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ConditionalFormatDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatListRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatListResultDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ConditionalFormatSetupResultDTO;
import com.tiptech.tipqaservices.service.ConditionalFormatService;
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

/**
 *
 * @author Paul
 */
@RestController(value = "ConditionalFormatController")
public class ConditionalFormatController {
    
    final static Logger logger = LogManager.getLogger(ConditionalFormatController.class);
    
    @Autowired
    private ConditionalFormatService conditionalFormatService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "condformat/getList", method = RequestMethod.PUT)
    public ConditionalFormatListResultDTO getList(@RequestBody ConditionalFormatListRequestDTO request) {
        ConditionalFormatListResultDTO response;
        //This end-point is being called from tip-condition-format find-form
        try {
            response = conditionalFormatService.getList(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ConditionalFormatListResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "condformat/save", method = RequestMethod.PUT)
    public ConditionalFormatListResultDTO save(@RequestBody ConditionalFormatSaveRequestDTO request) {
        ConditionalFormatListResultDTO response;
        //This end-point is being called from tip-condition-format find-form
        try {
            response = conditionalFormatService.save(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ConditionalFormatListResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "condformat/delete", method = RequestMethod.PUT)
    public ConditionalFormatListResultDTO delete(@RequestBody ConditionalFormatDeleteRequestDTO request) {
        ConditionalFormatListResultDTO response;
        //This end-point is being called from tip-condition-format find-form
        try {
            response = conditionalFormatService.delete(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ConditionalFormatListResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "condformat/getSetup", method = RequestMethod.PUT)
    public ConditionalFormatSetupResultDTO getSetup(@RequestBody ConditionalFormatListRequestDTO request) {
        ConditionalFormatSetupResultDTO response;
        //This end-point is being called from tip-condition-format find-form
        try {
            response = conditionalFormatService.getSetup(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ConditionalFormatSetupResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
