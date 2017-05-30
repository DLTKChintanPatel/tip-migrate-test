/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AssetSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.HanHeldCheckInToolGetBUResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBURequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldLogOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldLogOutResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateIPRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWORequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWOResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.service.AssetManagementService;
import com.tiptech.tipqaservices.service.HandHeldAssetManagementService;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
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
@RestController(value = "HandHeldAssetManagementController")
public class HandHeldAssetManagementController {
    final static Logger logger = LogManager.getLogger(HandHeldAssetManagementController.class);

    @Autowired
    HandHeldAssetManagementService handHeldAssetManagementService;
    
    @Autowired
    AssetManagementService assetManagementService;
    
    @Autowired
    private ServletContext context;
    
    
    @RequestMapping(value = "/HandHeldAssetManagement/updateLocations", method = RequestMethod.PUT)
    public HandHeldUpdateLocationAndCheckOutResponseDTO updateLocations(@RequestBody HandHeldUpdateLocationAndCheckOutRequestDTO req, HttpServletRequest request){
        HandHeldUpdateLocationAndCheckOutResponseDTO response;
        try {
             response = handHeldAssetManagementService.updateLocations(req , request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable  e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldUpdateLocationAndCheckOutResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/checkOutTools", method = RequestMethod.PUT)
    public HandHeldUpdateLocationAndCheckOutResponseDTO checkOutTools(@RequestBody HandHeldUpdateLocationAndCheckOutRequestDTO req, HttpServletRequest request){
        HandHeldUpdateLocationAndCheckOutResponseDTO response;
        try {
             response = handHeldAssetManagementService.checkOutTools(req , request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldUpdateLocationAndCheckOutResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/getHandHeldToolUsageOperation", method = RequestMethod.PUT)
    public HandHeldToolUsageGetOperationResponseDTO getHandHeldToolUsageOperation(@RequestBody HandHeldToolUsageGetOperationRequestDTO req, HttpServletRequest request) {
        HandHeldToolUsageGetOperationResponseDTO response;
        try {
             response = handHeldAssetManagementService.getHandHeldToolUsageOperation(req , request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldToolUsageGetOperationResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/handHeldToolUsageUpdateWO", method = RequestMethod.PUT)
    public HandHeldToolUsageUpdateWOResponseDTO updateAssetsUsageWO(@RequestBody HandHeldToolUsageUpdateWORequestDTO req, HttpServletRequest request) {
        HandHeldToolUsageUpdateWOResponseDTO response;
        try {
            response = handHeldAssetManagementService.updateAssetsUsageWO(req, request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldToolUsageUpdateWOResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "/HandHeldAssetManagement/getBusinessUnitForCheckIn", method = RequestMethod.PUT)
    public HanHeldCheckInToolGetBUResponseDTO getBusinessUnitForCheckIn(@RequestBody HandHeldCheckInToolGetBURequestDTO req, HttpServletRequest request){
        HanHeldCheckInToolGetBUResponseDTO response;
        try {
             response = handHeldAssetManagementService.getBusinessUnitForCheckIn(req , request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HanHeldCheckInToolGetBUResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/checkInAssets", method = RequestMethod.PUT)
    public AssetSaveResponseDTO checkInAssets(@RequestBody AssetSaveRequestListDTO req, HttpServletRequest request) {
        AssetSaveResponseDTO response = null;
        try {
            if(req != null && req.getSaveRequests() != null && !req.getSaveRequests().isEmpty()) {
                int noOfSaveRequests = req.getSaveRequests().size();
                String strippedLoginId = null;
                for(int i=0; i<noOfSaveRequests; i++) {
                    AssetSaveRequestDTO assetSaveReq = req.getSaveRequests().get(i);
                    if(strippedLoginId == null) {
                        strippedLoginId = handHeldAssetManagementService.getStrippedLoginId(assetSaveReq.getLoginId(), context.getRealPath(""));
                    }
                    assetSaveReq.setLoginId(strippedLoginId);
                    assetSaveReq.setRequestingEmployee(strippedLoginId);
                    //assetSaveReq.setRequestingEmployee(handHeldAssetManagementService.getStrippedLoginId(assetSaveReq.getRequestingEmployee(), context.getRealPath("")));
                }
            }
            response = assetManagementService.checkInAssets(
                    req,
                    EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString(),
                    request.getRemoteHost(),
                    context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/getHandHeldToolUsageOperationAndIpSn", method = RequestMethod.PUT)
    public AssetUsageIpSnResponseListDTO getHandHeldToolUsageOperationAndIpSn(@RequestBody HandHeldToolUsageGetOperationRequestDTO req, HttpServletRequest request){
        AssetUsageIpSnResponseListDTO response;
        try {
             response = handHeldAssetManagementService.getHandHeldToolUsageOperationAndIpSn(req , request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetUsageIpSnResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/updateAssetsUsageIP", method = RequestMethod.PUT)
    public AssetSaveResponseDTO updateAssetsUsageIP(@RequestBody HandHeldToolUsageUpdateIPRequestDTO req, HttpServletRequest request) {
        AssetSaveResponseDTO response;
        try {
            response = handHeldAssetManagementService.updateAssetsUsageIP(req, request.getRemoteHost(), context.getRealPath(""));
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/logOut", method = RequestMethod.PUT)
    public HandHeldLogOutResponseDTO logOut(@RequestBody HandHeldLogOutRequestDTO req, HttpServletRequest request) {
        HandHeldLogOutResponseDTO response = new HandHeldLogOutResponseDTO();
        try {
            UserLoginResponseDTO obj;
             obj = handHeldAssetManagementService.logout(
                     handHeldAssetManagementService.getStrippedLoginId(req.getLoginId(), context.getRealPath("")), 
                     req.getBusinessUnit(), request.getRemoteHost(), context.getRealPath(""));
             if(obj != null){
                 response.setIsLogOutSuccess(Boolean.TRUE);
             }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
