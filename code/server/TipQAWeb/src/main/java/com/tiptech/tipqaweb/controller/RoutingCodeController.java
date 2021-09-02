// LINT_TAG F797B801A2812689335D8DF25E843CA7F39A3079CB9B2EF4E5D88CBA98ACF5F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.RoutingAuditListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingDataResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingOpResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingStepRelationResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingOpRequestDTO;
import com.tiptech.tipqaservices.service.RoutingCodeService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rs
 */

@RestController(value = "RoutingCodeController")
public class RoutingCodeController {
    
    final static Logger logger = LogManager.getLogger(RoutingCodeController.class);
    
    @Autowired
    private RoutingCodeService routingCodeService;
    
    @RequestMapping(value = "/getRoutingList", method = RequestMethod.PUT)
    public RoutingListResponseDTO getRoutingList(@RequestBody RoutingListRequestDTO req){
        RoutingListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getRoutingList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getRoutingData", method = RequestMethod.PUT)
    public RoutingDataResponseDTO getRoutingData(@RequestBody RoutingDataRequestDTO req){
        RoutingDataResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getRoutingData(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/createSaveRoutingData", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO createSaveRoutingData(@RequestBody RoutingUpdateRequestDTO req){
        RoutingUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.createSaveRoutingData(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteRoutingData", method = RequestMethod.PUT)
    public BaseDTO deleteRoutingData(@RequestBody RoutingDataRequestDTO req){
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.deleteRoutingData(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getRoutingOpCodes", method = RequestMethod.PUT)
    public RoutingOpResponseDTO getRoutingOpCodes(@RequestBody RoutingOpRequestDTO req){
        RoutingOpResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getRoutingOpCodes(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingOpResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getAllRoutingOpCodes", method = RequestMethod.PUT)
    public RoutingOpResponseDTO getAllRoutingOpCodes(@RequestBody BaseRequestDTO req){
        RoutingOpResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getAllRoutingOpCodes(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingOpResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/reactivateRouting", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO reactivateRouting(@RequestBody RoutingUpdateRequestDTO req){
        RoutingUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.reactivateRouting(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getRoutingStepRelation", method = RequestMethod.PUT)
    public RoutingStepRelationResponseDTO getRoutingStepRelation(@RequestBody RoutingDataRequestDTO req){
        RoutingStepRelationResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getRoutingStepRelation(req, false);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingStepRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getRoutingAuditList", method = RequestMethod.PUT)
    public RoutingAuditListResponseDTO getRoutingAuditList(@RequestBody RoutingListRequestDTO req){
        RoutingAuditListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = routingCodeService.getRoutingAuditList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoutingAuditListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
