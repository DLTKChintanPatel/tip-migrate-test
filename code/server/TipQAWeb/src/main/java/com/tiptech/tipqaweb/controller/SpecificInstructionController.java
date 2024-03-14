// LINT_TAG 1A6A8027278624EE2016993C131CD029BA650685C6EF198EAA8374D2FEDE8A0B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.GetSpecInstOperationInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSpecInstOperationInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DeleteSpecificInstructionRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSpecificInstructionRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSpecificInstructionResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.WorkOrderUpdateNotificationDTO;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaweb.service.PushNotificationService;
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


@RestController(value = "SpecificInstructionController")
public class SpecificInstructionController {
    final static Logger logger = LogManager.getLogger(OperationCodeController.class);
    
    @Autowired
    private ShopFloorService shopFloorService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getspecificinstructionqueryresult", method = RequestMethod.PUT)
    public SpecificInstructionQueryResponseDTO getSpecificInstruction(@RequestBody SFEInstructionDataRequestDTO request) {
        SpecificInstructionQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = shopFloorService.getSpecificInstructionQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SpecificInstructionQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/saveorupdatespecificinstructiondata", method = RequestMethod.PUT)
    public SaveSpecificInstructionResponseDTO saveOrUpdateSpecificInstructionData(@RequestBody SaveSpecificInstructionRequestDTO request) {
        SaveSpecificInstructionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = shopFloorService.saveOrUpdateSpecificInstruction(request);
                if (request.getSnSpecificInstruction() != null
                        && request.getSnSpecificInstruction().getWorkOrder() != null
                        && !"N/A".equals(request.getSnSpecificInstruction().getWorkOrder())) {

                    String step = null;
                    if (request.getSnSpecificInstruction().getStepOrder() != null) {
                        step = request.getSnSpecificInstruction().getStepOrder().toString();
                    }
                    final String businessUnit = request.getSnSpecificInstruction().getBusinessUnit();
                    WorkOrderUpdateNotificationDTO payload =
                            new WorkOrderUpdateNotificationDTO();
                    payload.setWorkOrder(request.getSnSpecificInstruction().getWorkOrder());
                    payload.setForWOInst(true);
                    payload.setAuthorInfo(userInfo);
                    payload.setOperationStep(step);
                    payload.setBusinessUnit(request.getSnSpecificInstruction().getBusinessUnit());
                    pushNotificationService.publish(businessUnit, payload);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveSpecificInstructionResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deletespecificinstructiondata", method = RequestMethod.PUT)
    public SuccessDTO deletespecificinstructiondata(@RequestBody DeleteSpecificInstructionRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = shopFloorService.deleteSpecificInstructionData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getSpecInstOperationInfo", method = RequestMethod.PUT)
    public GetSpecInstOperationInfoResponseDTO getSpecInstOperationInfo (@RequestBody GetSpecInstOperationInfoRequestDTO req) {
        GetSpecInstOperationInfoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = shopFloorService.getSpecInstOperationInfo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSpecInstOperationInfoResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
}
