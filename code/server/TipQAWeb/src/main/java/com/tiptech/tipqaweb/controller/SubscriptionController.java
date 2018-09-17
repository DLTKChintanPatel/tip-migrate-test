// LINT_TAG 7AAFC5D087D57C429782B9FD4E368DB46DAF9A6FE3F677F128D66D31F1D5968E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.service.SubscriptionService;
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
@Controller(value = "SubscriptionController")
public class SubscriptionController {

    final static Logger logger = LogManager.getLogger(SubscriptionController.class);

    @Autowired
    private SubscriptionService subscriptionService;

    @RequestMapping(value = "/subscription/getNcSubscriptionList", method = RequestMethod.PUT)
    public @ResponseBody
    NcSubscriptionListResponseDTO getNcSubscriptionList(@RequestBody NcSubscriptionListRequestDTO aRequest) {
        NcSubscriptionListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.getNcSubscriptionList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcSubscriptionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/updateNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateNcSubscriptionRelation(@RequestBody NcSubscriptionUpdateRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.updateNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/saveNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveNcSubscriptionRelation(@RequestBody NcSubscriptionSaveRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.saveNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/deleteNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteNcSubscriptionRelation(@RequestBody NcSubscriptionDeleteRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.deleteNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}


