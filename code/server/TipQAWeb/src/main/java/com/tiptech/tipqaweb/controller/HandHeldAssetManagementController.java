// LINT_TAG 1AA15D5C472465E49B43DFE04B0C2BC487604E0143C87F69F7C9F4D53D864ADE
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
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBUResponseDTO;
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
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.service.AssetManagementService;
import com.tiptech.tipqaservices.service.HandHeldAssetManagementService;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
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
    public HandHeldUpdateLocationAndCheckOutResponseDTO updateLocations(@RequestBody HandHeldUpdateLocationAndCheckOutRequestDTO req, HttpServletRequest request) {
        HandHeldUpdateLocationAndCheckOutResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.updateLocations(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldUpdateLocationAndCheckOutResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/checkOutTools", method = RequestMethod.PUT)
    public HandHeldUpdateLocationAndCheckOutResponseDTO checkOutTools(@RequestBody HandHeldUpdateLocationAndCheckOutRequestDTO req, HttpServletRequest request) {
        HandHeldUpdateLocationAndCheckOutResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.checkOutTools(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldUpdateLocationAndCheckOutResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/getHandHeldToolUsageOperation", method = RequestMethod.PUT)
    public HandHeldToolUsageGetOperationResponseDTO getHandHeldToolUsageOperation(@RequestBody HandHeldToolUsageGetOperationRequestDTO req, HttpServletRequest request) {
        HandHeldToolUsageGetOperationResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.getHandHeldToolUsageOperation(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldToolUsageGetOperationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/handHeldToolUsageUpdateWO", method = RequestMethod.PUT)
    public HandHeldToolUsageUpdateWOResponseDTO updateAssetsUsageWO(@RequestBody HandHeldToolUsageUpdateWORequestDTO req, HttpServletRequest request) {
        HandHeldToolUsageUpdateWOResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.updateAssetsUsageWO(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldToolUsageUpdateWOResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/getBusinessUnitForCheckIn", method = RequestMethod.PUT)
    public HandHeldCheckInToolGetBUResponseDTO getBusinessUnitForCheckIn(@RequestBody HandHeldCheckInToolGetBURequestDTO req, HttpServletRequest request) {
        HandHeldCheckInToolGetBUResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.getBusinessUnitForCheckIn(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new HandHeldCheckInToolGetBUResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/HandHeldAssetManagement/checkInAssets", method = RequestMethod.PUT)
    public AssetSaveResponseDTO checkInAssets(@RequestBody AssetSaveRequestListDTO req, HttpServletRequest request) {
        AssetSaveResponseDTO response = null;
        UserLoginResponseDTO loginUserObj = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate() && !req.getSaveRequests().isEmpty()) {

                logger.debug("Request received to check in Assets is : " + req);

                int noOfSaveRequests = req.getSaveRequests().size();
                String strippedLoginId = null;
                for (int i = 0; i < noOfSaveRequests; i++) {
                    AssetSaveRequestDTO assetSaveReq = req.getSaveRequests().get(i);
                    if (strippedLoginId == null) {
                        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
                        loginRequestObj.setLoginId(assetSaveReq.getLoginId());
                        loginRequestObj.setRemoteHost(request.getRemoteHost());
                        loginUserObj = handHeldAssetManagementService.validateLoginIdAndGetUserObj(loginRequestObj, context.getRealPath(""), request.getSession().getId());

                        strippedLoginId = loginUserObj.getLoginId();
                    }
                    assetSaveReq.setLoginId(strippedLoginId);
                    assetSaveReq.setRequestingEmployee(strippedLoginId);
                }

                response = assetManagementService.checkInAssets(
                        req,
                        EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString(),
                        request.getRemoteHost(),
                        context.getRealPath(""),
                        request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } finally {
            if (loginUserObj != null) {
                try {
                    handHeldAssetManagementService.logout(
                            loginUserObj.getLoginId(),
                            loginUserObj.getBusinessUnit(),
                            request.getRemoteHost(),
                            context.getRealPath(""),
                            request.getSession().getId());
                } catch (Exception ex) {
                    logger.error("Exception Occured : " + ex.getMessage(), ex);
                    response = new AssetSaveResponseDTO();
                    response.setMessage("Exception Occured: " + ex.getMessage());
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/getHandHeldToolUsageOperationAndIpSn", method = RequestMethod.PUT)
    public AssetUsageIpSnResponseListDTO getHandHeldToolUsageOperationAndIpSn(@RequestBody HandHeldToolUsageGetOperationRequestDTO req, HttpServletRequest request){
        AssetUsageIpSnResponseListDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.getHandHeldToolUsageOperationAndIpSn(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetUsageIpSnResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/updateAssetsUsageIP", method = RequestMethod.PUT)
    public AssetSaveResponseDTO updateAssetsUsageIP(@RequestBody HandHeldToolUsageUpdateIPRequestDTO req, HttpServletRequest request) {
        AssetSaveResponseDTO response = null;
        //this end-point is not being called form front-end
        try {
            if (req != null && req.validate()) {
                response = handHeldAssetManagementService.updateAssetsUsageIP(req, request.getRemoteHost(), context.getRealPath(""), request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/HandHeldAssetManagement/logOut", method = RequestMethod.PUT)
    public HandHeldLogOutResponseDTO logOut(@RequestBody HandHeldLogOutRequestDTO req, HttpServletRequest request) {
        //HandHeldLogOutResponseDTO response = new HandHeldLogOutResponseDTO();
        //this end-point is not being called form front-end
        HandHeldLogOutResponseDTO response = null;
            try {
                if (req != null && req.validate()) {
                    UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
                    loginRequestObj.setLoginId(req.getLoginId());
                    loginRequestObj.setRemoteHost(request.getRemoteHost());
                    UserLoginResponseDTO loginUserObj = handHeldAssetManagementService.validateLoginIdAndGetUserObj(loginRequestObj, context.getRealPath(""), request.getSession().getId());

                    UserLoginResponseDTO obj = handHeldAssetManagementService.logout(
                            loginUserObj.getLoginId(),
                            loginRequestObj.getBusinessUnit(),
                            request.getRemoteHost(),
                            context.getRealPath(""),
                            request.getSession().getId());

                    if (obj != null) {
                        response = new HandHeldLogOutResponseDTO();
                        response.setIsLogOutSuccess(Boolean.TRUE);
                    }
                }
            } catch (Throwable e) {
                logger.error("Exception Occured : " + e.getMessage(), e);
                response = new HandHeldLogOutResponseDTO();
                response.setMessage(e.getMessage());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        return response;
    }
}
