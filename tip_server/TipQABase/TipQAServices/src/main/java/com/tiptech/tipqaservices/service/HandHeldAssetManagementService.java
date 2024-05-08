/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTransactionAuditDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GTransactionAudit;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPLICATION_ID;
import com.tiptech.tipqadatamodel.util.EnumTypes.HANDHELD_ASSET_TRANSACTION_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.AssetResponseDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnRequestDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBUResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBURequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateIPRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWORequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWOResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FilenameFilter;
import java.io.IOException;
import java.net.InetAddress;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Properties;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "HandHeldAssetManagementService")
@Scope("singleton")
public class HandHeldAssetManagementService {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private LocationService locationService;
    
    @Autowired
    private AssetManagementService assetManagementService;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private ToolDAO toolDAO;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private GTransactionAuditDAO gTransactionAuditDAO;
    
    final static Logger logger = LogManager.getLogger(HandHeldAssetManagementService.class);
    
    private static Properties parseProperties;
    
    public HandHeldUpdateLocationAndCheckOutResponseDTO updateLocations(HandHeldUpdateLocationAndCheckOutRequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldUpdateLocationAndCheckOutResponseDTO updateLocationAndCheckOutResponseObj = new HandHeldUpdateLocationAndCheckOutResponseDTO();
        List<String> assetsFailedList = new ArrayList<>();
        updateLocationAndCheckOutResponseObj.setAssetsFailedList(assetsFailedList);
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        LocationCodeRequestDTO locationCodeObj = new LocationCodeRequestDTO();
        String businessUnit,loginId;
        Boolean isLocationCodeValid;
        
        try{
            if(!StringHelper.isNullorEmpty(loginUserObj.getMessage())){
                updateLocationAndCheckOutResponseObj.setMessage(loginUserObj.getMessage());
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return updateLocationAndCheckOutResponseObj;
            }

            businessUnit = loginUserObj.getDefaultBU();
            loginId = loginUserObj.getLoginId();

            locationCodeObj.setAppliesToGt("T");
            locationCodeObj.setBusinessUnit(businessUnit);
            isLocationCodeValid = validateLocationCode(locationCodeObj, req.getLocationCode());
            if(!isLocationCodeValid){
                updateLocationAndCheckOutResponseObj.setMessage(String.format("Invalid location code %s", req.getLocationCode()));
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                return updateLocationAndCheckOutResponseObj;
            }

            List<AssetSaveRequestDTO> assetsInfoList = new ArrayList<>();
            AssetSaveRequestListDTO assetSaveListObj =  new AssetSaveRequestListDTO();
            for(String toolNum: req.getToolNumbers()){
                AssetRequestDTO assetRequestObj = new AssetRequestDTO();
                assetRequestObj.setLoginId(loginId);
                assetRequestObj.setToolNum(toolNum);
                assetRequestObj.setRequestingEmployee(loginId);
                assetRequestObj.setTransactionType(EnumTypes.ASSET_TRANSACTION_TYPE.NONE);
                assetRequestObj.setIsFromHandHeld(true);
                assetRequestObj.setBusinessUnit(businessUnit);
                AssetResponseDTO assetResponseObj;
                assetResponseObj = getAssetForUpdateLocation(assetRequestObj);
                if(!StringHelper.isNullorEmpty(assetResponseObj.getMessage())){
                    updateLocationAndCheckOutResponseObj.setMessage(assetResponseObj.getMessage());
                    updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    assetsFailedList.add(toolNum);
                }
                else {
                    AssetSaveRequestDTO assetSaveReqObj = new AssetSaveRequestDTO();
                    assetSaveReqObj.setLocationCode(req.getLocationCode());
                    assetSaveReqObj.setToolNum(assetResponseObj.getToolNum());
                    assetSaveReqObj.setRequestingEmployee(loginId);
                    assetSaveReqObj.setGtStatusCode(assetResponseObj.getGtStatusCode());
                    assetSaveReqObj.setPriority(null);
                    assetSaveReqObj.setToolCriticality("");
                    assetSaveReqObj.setStockRoomLocation("");
                    assetSaveReqObj.setBusinessUnit(businessUnit);
                    assetSaveReqObj.setLoginId(loginId);
                    assetsInfoList.add(assetSaveReqObj);
                }
            }
            
            if (assetsInfoList.size() > 0) {
                assetSaveListObj.setSaveRequests(assetsInfoList);
                AssetSaveResponseDTO assetSaveResponseObj;
                assetSaveResponseObj = assetManagementService.updateAssetLocations(assetSaveListObj);
                updateLocationAndCheckOutResponseObj.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
                if(updateLocationAndCheckOutResponseObj.getIsAssetUpdated()){
                    GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
                    gTransactionAuditObj.setLoginId(loginId);
                    gTransactionAuditObj.setApplicationId(APPLICATION_ID.HANDHELD_ASSET.toString());
                    gTransactionAuditObj.setBusinessUnit(businessUnit);
                    gTransactionAuditObj.setTransactionType(HANDHELD_ASSET_TRANSACTION_TYPE.UPDATE_LOCATION.toString());
                    gTransactionAuditObj.setTransactionQuantity(req.getToolNumbers().size());
                    gTransactionAuditObj.setMachine(remoteHost);
                    gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
                    gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);
                }
                if (assetsFailedList.isEmpty()) {  //don't override the failed message if any
                    updateLocationAndCheckOutResponseObj.setMessage(assetSaveResponseObj.getMessage());
                    updateLocationAndCheckOutResponseObj.setMessageType(assetSaveResponseObj.getMessageType());
                }
            }
        }
        finally {
            if(!StringHelper.isNullorEmpty(loginUserObj.getDefaultBU()) && !StringHelper.isNullorEmpty(loginUserObj.getLoginId())){
                logout(loginUserObj.getLoginId(),loginUserObj.getDefaultBU(),remoteHost,absoluteContexPath);
            }
        }
       
        return updateLocationAndCheckOutResponseObj;
        
    }
    
    public HandHeldUpdateLocationAndCheckOutResponseDTO checkOutTools(HandHeldUpdateLocationAndCheckOutRequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldUpdateLocationAndCheckOutResponseDTO updateLocationAndCheckOutResponseObj = new HandHeldUpdateLocationAndCheckOutResponseDTO();
        List<String> assetsFailedList = new ArrayList<>();
        updateLocationAndCheckOutResponseObj.setAssetsFailedList(assetsFailedList);
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        LocationCodeRequestDTO locationCodeObj = new LocationCodeRequestDTO();
        String businessUnit,loginId;
        Boolean isLocationCodeValid;
        try{
            if(!StringHelper.isNullorEmpty(loginUserObj.getMessage())){
                updateLocationAndCheckOutResponseObj.setMessage(loginUserObj.getMessage());
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return updateLocationAndCheckOutResponseObj;
            }

            businessUnit = loginUserObj.getDefaultBU();
            loginId = loginUserObj.getLoginId();

            locationCodeObj.setAppliesToGt("T");
            locationCodeObj.setBusinessUnit(businessUnit);
            isLocationCodeValid = validateLocationCode(locationCodeObj, req.getLocationCode());
            if(!isLocationCodeValid){
                updateLocationAndCheckOutResponseObj.setMessage(String.format("Invalid location code %s", req.getLocationCode()));
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                return updateLocationAndCheckOutResponseObj;
            }

            List<AssetSaveRequestDTO> assetsInfoList = new ArrayList<>();
            AssetSaveRequestListDTO assetSaveListObj =  new AssetSaveRequestListDTO();
            for(String toolNum: req.getToolNumbers()){
                AssetRequestDTO assetRequestObj = new AssetRequestDTO();
                assetRequestObj.setLoginId(loginId);
                assetRequestObj.setToolNum(toolNum);
                assetRequestObj.setRequestingEmployee(loginId);
                assetRequestObj.setTransactionType(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);
                assetRequestObj.setIsFromHandHeld(true);
                assetRequestObj.setBusinessUnit(businessUnit);
                AssetResponseDTO assetResponseObj;
                assetResponseObj = assetManagementService.getAsset(assetRequestObj);
                if(!StringHelper.isNullorEmpty(assetResponseObj.getMessage())){
                    updateLocationAndCheckOutResponseObj.setMessage(assetResponseObj.getMessage());
                    updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                    assetsFailedList.add(toolNum);
                }
                else {
                    AssetSaveRequestDTO assetSaveReqObj = new AssetSaveRequestDTO();
                    assetSaveReqObj.setLocationCode(req.getLocationCode());
                    assetSaveReqObj.setToolNum(assetResponseObj.getToolNum());
                    assetSaveReqObj.setRequestingEmployee(loginId);
                    assetSaveReqObj.setGtStatusCode("OE");
                    assetSaveReqObj.setPriority(null);
                    assetSaveReqObj.setToolCriticality("");
                    assetSaveReqObj.setStockRoomLocation("");
                    assetSaveReqObj.setBusinessUnit(businessUnit);
                    assetSaveReqObj.setLoginId(loginId);
                    assetsInfoList.add(assetSaveReqObj);
                }
            }
            
            if (assetsInfoList.size() > 0) {
                assetSaveListObj.setSaveRequests(assetsInfoList);
                AssetSaveResponseDTO assetSaveResponseObj;
                assetSaveResponseObj = assetManagementService.checkOutAssets(assetSaveListObj);
                updateLocationAndCheckOutResponseObj.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
                if(updateLocationAndCheckOutResponseObj.getIsAssetUpdated()){
                    GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
                    gTransactionAuditObj.setLoginId(loginId);
                    gTransactionAuditObj.setApplicationId(APPLICATION_ID.HANDHELD_ASSET.toString());
                    gTransactionAuditObj.setBusinessUnit(businessUnit);
                    gTransactionAuditObj.setTransactionType(HANDHELD_ASSET_TRANSACTION_TYPE.TOOL_CHECK_OUT.toString());
                    gTransactionAuditObj.setTransactionQuantity(req.getToolNumbers().size());
                    gTransactionAuditObj.setMachine(remoteHost);
                    gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
                    gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);

                }
                if (assetsFailedList.isEmpty()) {  //don't override the failed message if any
                    updateLocationAndCheckOutResponseObj.setMessage(assetSaveResponseObj.getMessage());
                    updateLocationAndCheckOutResponseObj.setMessageType(assetSaveResponseObj.getMessageType());
                }
            }
        }
        finally {
            if(!StringHelper.isNullorEmpty(loginUserObj.getDefaultBU()) && !StringHelper.isNullorEmpty(loginUserObj.getLoginId())){
                logout(loginUserObj.getLoginId(),loginUserObj.getDefaultBU(),remoteHost,absoluteContexPath);
            }
        }
        logout(loginUserObj.getLoginId(),loginUserObj.getDefaultBU(),remoteHost,absoluteContexPath);
        return updateLocationAndCheckOutResponseObj;
    }
    
    
     public HandHeldToolUsageGetOperationResponseDTO getHandHeldToolUsageOperation(HandHeldToolUsageGetOperationRequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldToolUsageGetOperationResponseDTO toolUsageGetOperationResponseObj = new HandHeldToolUsageGetOperationResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        req.setWorkOrder(getStrippedWorkOrderId(req.getWorkOrder(), absoluteContexPath));
        String businessUnit,loginId;
        
        if(!StringHelper.isNullorEmpty(loginUserObj.getMessage())){
            toolUsageGetOperationResponseObj.setMessage(loginUserObj.getMessage());
            toolUsageGetOperationResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return toolUsageGetOperationResponseObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        
        toolUsageGetOperationResponseObj = getAssetUsageOperations(req.getWorkOrder(), businessUnit, req.getStepOrder());
        toolUsageGetOperationResponseObj.setLoginId(req.getLoginId());
        toolUsageGetOperationResponseObj.setBusinessUnit(businessUnit);
        
        return toolUsageGetOperationResponseObj;
     }
     
     public HandHeldToolUsageUpdateWOResponseDTO updateAssetsUsageWO(HandHeldToolUsageUpdateWORequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable {
        HandHeldToolUsageUpdateWOResponseDTO toolUsageUpdateWO = new HandHeldToolUsageUpdateWOResponseDTO();
        List<String> assetsFailedList = new ArrayList<>();
        toolUsageUpdateWO.setAssetsFailedList(assetsFailedList);
        List<RecordToolUsageRequestDTO> toolUsageInfoReqObj = new ArrayList<>();
        AssetUsageSaveRequestListDTO assetUsageSaveRequestList = new AssetUsageSaveRequestListDTO();
        logger.debug("Request received to update Usage WO is : "+req);
        
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        UserLoginResponseDTO loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj, absoluteContexPath);

        req.setLoginId(loginUserObj.getLoginId());
        req.setWorkOrder(getStrippedWorkOrderId(req.getWorkOrder(), absoluteContexPath));
        GWorkOrders gworkOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
        try{
            for(String toolNum : req.getToolNumbers()){
                AssetRequestDTO assetRequestObj = new AssetRequestDTO();
                assetRequestObj.setLoginId(req.getLoginId());
                assetRequestObj.setToolNum(toolNum);
                assetRequestObj.setRequestingEmployee(req.getLoginId());
                assetRequestObj.setTransactionType(EnumTypes.ASSET_TRANSACTION_TYPE.NONE);
                assetRequestObj.setBusinessUnit(req.getBusinessUnit());
                assetRequestObj.setIsFromHandHeld(true);
                AssetResponseDTO assetResponseObj;
                assetResponseObj = assetManagementService.getAsset(assetRequestObj);
                if(!StringHelper.isNullorEmpty(assetResponseObj.getMessage())){
                    toolUsageUpdateWO.setMessage(assetResponseObj.getMessage());
                    toolUsageUpdateWO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                    assetsFailedList.add(toolNum);
                }
                else {
                    RecordToolUsageRequestDTO toolUsageReqObjTemp = new RecordToolUsageRequestDTO();
                    toolUsageReqObjTemp.setWorkOrder(req.getWorkOrder());
                    toolUsageReqObjTemp.setToolNum(toolNum);
                    toolUsageReqObjTemp.setOperation(req.getOperation());
                    toolUsageReqObjTemp.setStepOrder(req.getStepOrder());
                    toolUsageReqObjTemp.setStepOrderSub(req.getStepOrderSub());
                    toolUsageReqObjTemp.setBusinessUnit(req.getBusinessUnit());
                    toolUsageReqObjTemp.setWhoModified(req.getLoginId());
                    toolUsageReqObjTemp.setLoginid(req.getLoginId());
                    toolUsageReqObjTemp.setPartNumber(gworkOrder != null ? gworkOrder.getPartNumber() : "");
                    toolUsageReqObjTemp.setLocationCode(assetResponseObj.getLocationCode());
                    toolUsageInfoReqObj.add(toolUsageReqObjTemp);
                }
            }

            if (toolUsageInfoReqObj.size() > 0) {
                assetUsageSaveRequestList.setAssetUsages(toolUsageInfoReqObj);
                AssetSaveResponseDTO assetSaveResponseObj = assetManagementService.updateAssetUsageWOs(assetUsageSaveRequestList);
                if(assetSaveResponseObj.getIsAssetUpdated()){
                    GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
                    gTransactionAuditObj.setLoginId(req.getLoginId());
                    gTransactionAuditObj.setApplicationId(APPLICATION_ID.HANDHELD_ASSET.toString());
                    gTransactionAuditObj.setBusinessUnit(req.getBusinessUnit());
                    gTransactionAuditObj.setTransactionType(HANDHELD_ASSET_TRANSACTION_TYPE.TOOL_USAGE_WO.toString());
                    gTransactionAuditObj.setTransactionQuantity(req.getToolNumbers().size());
                    gTransactionAuditObj.setMachine(remoteHost);
                    gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
                    gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);

                }
                if (assetsFailedList.isEmpty()) {
                    toolUsageUpdateWO.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
                    toolUsageUpdateWO.setMessage(assetSaveResponseObj.getMessage());
                    toolUsageUpdateWO.setMessageType(assetSaveResponseObj.getMessageType());
                }    
            }
        }
        finally {
            logout(req.getLoginId(), req.getBusinessUnit(),remoteHost,absoluteContexPath);
        }
        
        return toolUsageUpdateWO;
     }
     
     public AssetSaveResponseDTO updateAssetsUsageIP(HandHeldToolUsageUpdateIPRequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable {
        AssetSaveResponseDTO assetSaveResponseObj = new AssetSaveResponseDTO();
        List<String> assetsFailedList = new ArrayList<>();
        List<RecordToolUsageRequestDTO> toolUsageInfoReqObj = new ArrayList<>();
        AssetUsageSaveRequestListDTO assetUsageSaveRequestList = new AssetUsageSaveRequestListDTO();
        logger.debug("Request received to update Usage IP is : "+req);
        
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        UserLoginResponseDTO loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj, absoluteContexPath);
        
        String errMsg = null;
        req.setLoginId(loginUserObj.getLoginId());
        req.setWorkOrder(getStrippedWorkOrderId(req.getWorkOrder(), absoluteContexPath));
        GWorkOrders gworkOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
        try {
            AssetResponseDTO assetResponseObj = null;
            for(int i=0;i<req.getCritCodeList().size();i++){
                for(String toolNum : req.getToolNumbers()){
                    if(i == 0){
                        AssetRequestDTO assetRequestObj = new AssetRequestDTO();
                        assetRequestObj.setLoginId(req.getLoginId());
                        assetRequestObj.setToolNum(toolNum);
                        assetRequestObj.setRequestingEmployee(req.getLoginId());
                        assetRequestObj.setTransactionType(EnumTypes.ASSET_TRANSACTION_TYPE.NONE);
                        assetRequestObj.setBusinessUnit(req.getBusinessUnit());
                        assetRequestObj.setIsFromHandHeld(true);
                        
                        assetResponseObj = assetManagementService.getAsset(assetRequestObj);
                        if(!StringHelper.isNullorEmpty(assetResponseObj.getMessage())){
                            errMsg = assetResponseObj.getMessage();
                            assetsFailedList.add(toolNum);
                        }
                    }
                    
                    if (!assetsFailedList.contains(toolNum)) {
                        RecordToolUsageRequestDTO toolUsageReqObjTemp = new RecordToolUsageRequestDTO();
                        toolUsageReqObjTemp.setToolNum(toolNum);
                        toolUsageReqObjTemp.setModule("IP");
                        toolUsageReqObjTemp.setLoginid(req.getLoginId());
                        toolUsageReqObjTemp.setBusinessUnit(req.getBusinessUnit());
                        toolUsageReqObjTemp.setModuleSn(req.getModuleSn());
                        toolUsageReqObjTemp.setWorkOrder(req.getWorkOrder());
                        toolUsageReqObjTemp.setOperation(req.getOperation());
                        toolUsageReqObjTemp.setCritCode(req.getCritCodeList().get(i));
                        toolUsageReqObjTemp.setCritType(req.getCritTypeList().get(i));
                        toolUsageReqObjTemp.setCritSn(req.getCritSnList().get(i));
                        toolUsageReqObjTemp.setOperation(req.getOperation());
                        toolUsageReqObjTemp.setWhoModified(req.getLoginId());
                        toolUsageReqObjTemp.setStepOrder(req.getStepOrder());
                        toolUsageReqObjTemp.setStepOrderSub(req.getStepOrderSub());
                        toolUsageReqObjTemp.setPartNumber(gworkOrder != null ? gworkOrder.getPartNumber() : "");
                        toolUsageReqObjTemp.setLocationCode(assetResponseObj != null ? assetResponseObj.getLocationCode(): "");

                        toolUsageInfoReqObj.add(toolUsageReqObjTemp);
                    }
                }
            }
            
            if (toolUsageInfoReqObj.size() > 0) {
                assetUsageSaveRequestList.setAssetUsages(toolUsageInfoReqObj);

                assetSaveResponseObj = assetManagementService.updateAssetUsageIPs(assetUsageSaveRequestList);

                GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
                gTransactionAuditObj.setLoginId(req.getLoginId());
                gTransactionAuditObj.setApplicationId(APPLICATION_ID.HANDHELD_ASSET.toString());
                gTransactionAuditObj.setBusinessUnit(req.getBusinessUnit());
                gTransactionAuditObj.setTransactionType(HANDHELD_ASSET_TRANSACTION_TYPE.TOOL_USAGE_IP.toString());
                gTransactionAuditObj.setTransactionQuantity(req.getToolNumbers().size());
                gTransactionAuditObj.setMachine(remoteHost);
                gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
                gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);
            }
            if (!assetsFailedList.isEmpty()) {
                assetSaveResponseObj.setMessage(errMsg);
                assetSaveResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                assetSaveResponseObj.setAssetsFailedList(assetsFailedList);
            }
            
        } finally {
            logout(req.getLoginId(), req.getBusinessUnit(),remoteHost,absoluteContexPath);
        }
        return assetSaveResponseObj;
     }
     
     
    public HandHeldCheckInToolGetBUResponseDTO getBusinessUnitForCheckIn(HandHeldCheckInToolGetBURequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldCheckInToolGetBUResponseDTO getBuRequestObj = new HandHeldCheckInToolGetBUResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        String businessUnit;
        
        if(!StringHelper.isNullorEmpty(loginUserObj.getMessage())){
            getBuRequestObj.setMessage(loginUserObj.getMessage());
            getBuRequestObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return getBuRequestObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        
        getBuRequestObj.setLoginId(req.getLoginId()); //Always send the original unstripped login Id.
        getBuRequestObj.setBusinessUnit(businessUnit);
        getBuRequestObj.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        
        return getBuRequestObj;
    
    }
    
    public AssetUsageIpSnResponseListDTO getHandHeldToolUsageOperationAndIpSn(HandHeldToolUsageGetOperationRequestDTO req, String remoteHost, String absoluteContexPath) throws Throwable{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        AssetUsageIpSnResponseListDTO toolUsageOperationAndIpSnResponseListObj = new AssetUsageIpSnResponseListDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        req.setWorkOrder(getStrippedWorkOrderId(req.getWorkOrder(), absoluteContexPath));
        String businessUnit,loginId;
        
        if(!StringHelper.isNullorEmpty(loginUserObj.getMessage())){
            toolUsageOperationAndIpSnResponseListObj.setMessage(loginUserObj.getMessage());
            toolUsageOperationAndIpSnResponseListObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return toolUsageOperationAndIpSnResponseListObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        
        HandHeldToolUsageGetOperationResponseDTO toolUsageGetOperationResponseObj = getAssetUsageOperations(req.getWorkOrder(), businessUnit, req.getStepOrder());
        if(!StringHelper.isNullorEmpty(toolUsageGetOperationResponseObj.getMessage())){
            toolUsageOperationAndIpSnResponseListObj.setMessage(toolUsageGetOperationResponseObj.getMessage());
            toolUsageOperationAndIpSnResponseListObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return toolUsageOperationAndIpSnResponseListObj;
        }
        AssetUsageIpSnRequestDTO assetIpSnRequestObj = new AssetUsageIpSnRequestDTO();
        assetIpSnRequestObj.setBusinessUnit(businessUnit);
        assetIpSnRequestObj.setOperationCode(toolUsageGetOperationResponseObj.getOperationCode());
        assetIpSnRequestObj.setStepOrder(req.getStepOrder());
        assetIpSnRequestObj.setSubStepOrder(toolUsageGetOperationResponseObj.getStepOrderSub());
        assetIpSnRequestObj.setWorkOrder(req.getWorkOrder());
        
        toolUsageOperationAndIpSnResponseListObj  = assetManagementService.getAssetUsageIpSns(assetIpSnRequestObj);
        toolUsageOperationAndIpSnResponseListObj.setOperationCode(toolUsageGetOperationResponseObj.getOperationCode());
        toolUsageOperationAndIpSnResponseListObj.setStepOrderSub(toolUsageGetOperationResponseObj.getStepOrderSub());
        toolUsageOperationAndIpSnResponseListObj.setLoginId(req.getLoginId());//Always set the original unstripped login id
        toolUsageOperationAndIpSnResponseListObj.setBusinessUnit(businessUnit);
        
        return toolUsageOperationAndIpSnResponseListObj;
    }
    
    private AssetResponseDTO getAssetForUpdateLocation(AssetRequestDTO req) throws InstantiationException, IllegalAccessException, SQLException, Exception {
        AssetResponseDTO resp = new AssetResponseDTO();
        String validationResult = "";
        
        GtMaster tool = toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);
//        Date currentDate = new Date();
        if (isNull(tool)) {
            validationResult = "Tool number doesn't exist in GT Master";
        }else{
//            if(tool.getCalDueDate() != null){
//                if(currentDate.after(tool.getCalDueDate())){
//                    validationResult = "Calibration on this tool is due. Cannot Check Out/Check In/Record Tool Usage.";
//                }   
//            }
            if (validationResult.isEmpty()){
                    validationResult = validationService.validateAsset(req, tool);
            }
                    if (validationResult.isEmpty()) {
                        resp.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        resp.setToolNum(tool.getToolNum());
                        resp.setToolNumDesc(tool.getToolNumDesc());
                        resp.setCalDueDate(tool.getCalDueDate());
                        resp.setGtStatusCode(tool.getGtStatusCode());
                        resp.setGtype(tool.getGtype());
                        resp.setStockRoom(tool.getStockRoom());
                        resp.setToolCriticalityCode(tool.getToolCriticalityCode());
                        resp.setPriority(tool.getPriority());
                        resp.setStockRoomLocation(tool.getLocation());
                    }
            
        }
        
        if (!validationResult.isEmpty()) {
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            resp.setMessage(validationResult);
        }

        return resp;
    }

     
    private HandHeldToolUsageGetOperationResponseDTO getAssetUsageOperations(String workOrder, String businessUnit, long stepOrder){
        HandHeldToolUsageGetOperationResponseDTO  handHeldToolUsageGetOperationResponseObj = new HandHeldToolUsageGetOperationResponseDTO();
        List<GWorkOrderOperationSteps> woOperations = workOrderDAO.getHandheldWOOperationAndStepOrderSub(workOrder, businessUnit, stepOrder);
        if(woOperations.size() > 1){
            handHeldToolUsageGetOperationResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            handHeldToolUsageGetOperationResponseObj.setMessage("More than one Operation code and Sub Step Order are found for scanned Work Order");
            
        }
        else if(woOperations.isEmpty()){
            handHeldToolUsageGetOperationResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            handHeldToolUsageGetOperationResponseObj.setMessage("No Operation code and Sub Step Order are found for scanned Work Order and Step Order");
            
        }
        else{
            handHeldToolUsageGetOperationResponseObj.setOperationCode((woOperations.get(0)).getOperationCode());
            handHeldToolUsageGetOperationResponseObj.setStepOrderSub((woOperations.get(0)).getStepOrderSub());
            handHeldToolUsageGetOperationResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return handHeldToolUsageGetOperationResponseObj;
    }
    
    public UserLoginResponseDTO validateLoginIdAndGetUserObj(UserLoginRequestDTO req, String absoluteContexPath) throws Throwable {
        req.setLoginId(getStrippedLoginId(req.getLoginId(), absoluteContexPath));
        return (userService.login(req, false, EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString(), absoluteContexPath));
    }
    
    private static void loadParseProperties(String absoluteContexPath) throws FileNotFoundException, IOException {
        if (parseProperties == null) {
            String propFile;
            String dir = absoluteContexPath + File.separator + "WEB-INF" + File.separator + "parse" + File.separator;
            File dirObj = new File(dir);

            File[] fileList = dirObj.listFiles(new FilenameFilter() {
                @Override
                public boolean accept(File dirObj, String filename) {
                    return filename.equals("parsing.properties");
                }
            });
            if (fileList != null) {
                propFile = fileList[0].getAbsolutePath();
            } else {
                propFile = dir + "parsing.properties";
            }

            File file = new File(propFile);
            logger.debug("Parse properties path is : "+propFile);
            parseProperties = new Properties();
            if (file.exists() && file.canRead()) {
                
                try (FileInputStream fileInput = new FileInputStream(file)) {
                    parseProperties.load(fileInput);
                }
            } else {
                logger.debug("We DO NOT have the permission to read the parse property file OR it does NOT exist");
            }
        }
    }
    
    public String getStrippedLoginId(String loginIdSentFromClient, String absoluteContextPath) throws IOException {
        String strippedLoginId = loginIdSentFromClient;
        loadParseProperties(absoluteContextPath);
        logger.debug("Parse properties available are : "+parseProperties != null ? parseProperties.toString():"null");
        if(parseProperties != null && parseProperties.containsKey("LOGIN_ID_PREFIX_TO_SKIP")) {
            int loginIdPrefixToSkip = Integer.parseInt(parseProperties.getProperty("LOGIN_ID_PREFIX_TO_SKIP"));
            strippedLoginId = loginIdSentFromClient.substring(loginIdPrefixToSkip);
        }
        logger.debug("Stripped login ID is : "+strippedLoginId);
        return strippedLoginId;
    }
    
    private String getStrippedWorkOrderId(String workOrderIdSentFromClient, String absoluteContextPath) throws IOException {
        String strippedWorkOrderId = workOrderIdSentFromClient;
        loadParseProperties(absoluteContextPath);
        if(parseProperties != null && parseProperties.containsKey("WORKORDER_ID_PREFIX_TO_SKIP")) {
            int workOrderIdPrefixToSkip = Integer.parseInt(parseProperties.getProperty("WORKORDER_ID_PREFIX_TO_SKIP"));
            strippedWorkOrderId = workOrderIdSentFromClient.substring(workOrderIdPrefixToSkip);
        }
        
        return strippedWorkOrderId;
    }
            
    private Boolean validateLocationCode(LocationCodeRequestDTO req, String locationCode){
        LocationCodeResponseListDTO locationCodeList;
        Boolean isValid = false;
        locationCodeList = locationService.getLocationCodes(req);
        for(LocationCodeResponseDTO tempObj : locationCodeList.getLocationCodes()){
            if(tempObj.getLocateCode().equals(locationCode)){
                isValid = true;
                break;
            }
        }
        return isValid;
    }
    
    public UserLoginResponseDTO logout(String loginId, String businessUnit, String client, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO res = new UserLoginResponseDTO();
        UserLoginRequestDTO loginObj = new UserLoginRequestDTO();
        loginObj.setBusinessUnit(businessUnit);
        loginObj.setLoginId(loginId);
        userService.logout(loginObj, client, absoluteContexPath, APPLICATION_ID.HANDHELD_ASSET.toString());
        return res;
    }
            
}
