/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.AssetResponseDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnRequestDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.HanHeldCheckInToolGetBUResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldCheckInToolGetBURequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageGetOperationResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateIPRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWORequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldToolUsageUpdateWOResponseDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.HandHeldUpdateLocationAndCheckOutResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseDTO;
import java.io.File;
import java.io.FileInputStream;
import java.io.FilenameFilter;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.List;
import java.util.Properties;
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
    
    
    public HandHeldUpdateLocationAndCheckOutResponseDTO  updateLocations(HandHeldUpdateLocationAndCheckOutRequestDTO req, String remoteHost, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldUpdateLocationAndCheckOutResponseDTO updateLocationAndCheckOutResponseObj = new HandHeldUpdateLocationAndCheckOutResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        LocationCodeRequestDTO locationCodeObj = new LocationCodeRequestDTO();
        String businessUnit,loginId;
        Boolean isLocationCodeValid;
        
        
        if((loginUserObj.getMessage()).contains("Invalid")){
            updateLocationAndCheckOutResponseObj.setMessage("Invalid LoginId");
            updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return updateLocationAndCheckOutResponseObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        locationCodeObj.setAppliesToGt("T");
        locationCodeObj.setBusinessUnit(businessUnit);
        isLocationCodeValid = validateLocationCode(locationCodeObj, req.getLocationCode());
        if(!isLocationCodeValid){
            updateLocationAndCheckOutResponseObj.setMessage("Invalid Location Code");
            updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
            return updateLocationAndCheckOutResponseObj;
        }
        
        List<AssetSaveRequestDTO> assetsInfoList = null;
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
            assetResponseObj = assetManagementService.getAsset(assetRequestObj);
            if(assetResponseObj.getMessage() != null && !(assetResponseObj.getMessage()).isEmpty()){
                updateLocationAndCheckOutResponseObj.setMessage(assetResponseObj.getMessage());
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                return updateLocationAndCheckOutResponseObj;
            }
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
        assetSaveListObj.setSaveRequests(assetsInfoList);
        AssetSaveResponseDTO assetSaveResponseObj;
        assetSaveResponseObj = assetManagementService.updateAssetLocations(assetSaveListObj);
        updateLocationAndCheckOutResponseObj.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
        updateLocationAndCheckOutResponseObj.setMessage(assetSaveResponseObj.getMessage());
        updateLocationAndCheckOutResponseObj.setMessageType(assetSaveResponseObj.getMessageType());
        return updateLocationAndCheckOutResponseObj;
    
    }
    
    public HandHeldUpdateLocationAndCheckOutResponseDTO checkOutTools(HandHeldUpdateLocationAndCheckOutRequestDTO req, String remoteHost, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldUpdateLocationAndCheckOutResponseDTO updateLocationAndCheckOutResponseObj = new HandHeldUpdateLocationAndCheckOutResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        LocationCodeRequestDTO locationCodeObj = new LocationCodeRequestDTO();
        String businessUnit,loginId;
        Boolean isLocationCodeValid;
        
        if((loginUserObj.getMessage()).contains("Invalid")){
            updateLocationAndCheckOutResponseObj.setMessage("Invalid LoginId");
            updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return updateLocationAndCheckOutResponseObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        locationCodeObj.setAppliesToGt("T");
        locationCodeObj.setBusinessUnit(businessUnit);
        isLocationCodeValid = validateLocationCode(locationCodeObj, req.getLocationCode());
        if(!isLocationCodeValid){
            updateLocationAndCheckOutResponseObj.setMessage("Invalid Location Code");
            updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
            return updateLocationAndCheckOutResponseObj;
        }
        
        List<AssetSaveRequestDTO> assetsInfoList = null;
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
            if(assetResponseObj.getMessage() != null && !(assetResponseObj.getMessage()).isEmpty()){
                updateLocationAndCheckOutResponseObj.setMessage(assetResponseObj.getMessage());
                updateLocationAndCheckOutResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                return updateLocationAndCheckOutResponseObj;
            }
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
        assetSaveListObj.setSaveRequests(assetsInfoList);
        AssetSaveResponseDTO assetSaveResponseObj;
        assetSaveResponseObj = assetManagementService.checkOutAssets(assetSaveListObj);
        updateLocationAndCheckOutResponseObj.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
        updateLocationAndCheckOutResponseObj.setMessage(assetSaveResponseObj.getMessage());
        updateLocationAndCheckOutResponseObj.setMessageType(assetSaveResponseObj.getMessageType());
        return updateLocationAndCheckOutResponseObj;
    }
    
    
     public HandHeldToolUsageGetOperationResponseDTO getHandHeldToolUsageOperation(HandHeldToolUsageGetOperationRequestDTO req, String remoteHost, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HandHeldToolUsageGetOperationResponseDTO toolUsageGetOperationResponseObj = new HandHeldToolUsageGetOperationResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        String businessUnit,loginId;
        
        if((loginUserObj.getMessage()).contains("Invalid")){
            toolUsageGetOperationResponseObj.setMessage("Invalid LoginId");
            toolUsageGetOperationResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return toolUsageGetOperationResponseObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        
        toolUsageGetOperationResponseObj = getAssetUsageOperations(req.getWorkOrder(), businessUnit, req.getStepOrder());
        toolUsageGetOperationResponseObj.setLoginId(loginId);
        toolUsageGetOperationResponseObj.setBusinessUnit(businessUnit);
        
        return toolUsageGetOperationResponseObj;
     }
     
     public HandHeldToolUsageUpdateWOResponseDTO updateAssetsUsageWO(HandHeldToolUsageUpdateWORequestDTO req) throws Exception {
        HandHeldToolUsageUpdateWOResponseDTO toolUsageUpdateWO = new HandHeldToolUsageUpdateWOResponseDTO();
        List<RecordToolUsageRequestDTO> toolUsageInfoReqObj = null;
        AssetUsageSaveRequestListDTO assetUsageSaveRequestList = new AssetUsageSaveRequestListDTO();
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
            if(assetResponseObj.getMessage() != null && !(assetResponseObj.getMessage()).isEmpty()){
                toolUsageUpdateWO.setMessage(assetResponseObj.getMessage());
                toolUsageUpdateWO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                return toolUsageUpdateWO;
            }
            RecordToolUsageRequestDTO toolUsageReqObjTemp = new RecordToolUsageRequestDTO();
            toolUsageReqObjTemp.setWorkOrder(req.getWorkOrder());
            toolUsageReqObjTemp.setToolNum(toolNum);
            toolUsageReqObjTemp.setOperation(req.getOperation());
            toolUsageReqObjTemp.setStepOrder(req.getStepOrder());
            toolUsageReqObjTemp.setStepOrderSub(req.getStepOrderSub());
            toolUsageReqObjTemp.setBusinessUnit(req.getBusinessUnit());
            toolUsageReqObjTemp.setWhoModified(req.getWhoModified());
            toolUsageReqObjTemp.setLoginid(req.getLoginId());
            
            toolUsageInfoReqObj.add(toolUsageReqObjTemp);
        }
        assetUsageSaveRequestList.setAssetUsages(toolUsageInfoReqObj);
        AssetSaveResponseDTO assetSaveResponseObj = null;
        assetSaveResponseObj = assetManagementService.updateAssetUsageWOs(assetUsageSaveRequestList);
        toolUsageUpdateWO.setIsAssetUpdated(assetSaveResponseObj.getIsAssetUpdated());
        toolUsageUpdateWO.setMessage(assetSaveResponseObj.getMessage());
        toolUsageUpdateWO.setMessageType(assetSaveResponseObj.getMessageType());
        return toolUsageUpdateWO;
     }
     
     public AssetSaveResponseDTO updateAssetsUsageIP(HandHeldToolUsageUpdateIPRequestDTO req) throws Exception {
        AssetSaveResponseDTO assetSaveResponseObj = new AssetSaveResponseDTO();
        List<RecordToolUsageRequestDTO> toolUsageInfoReqObj = null;
        AssetUsageSaveRequestListDTO assetUsageSaveRequestList = new AssetUsageSaveRequestListDTO();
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
                    AssetResponseDTO assetResponseObj;
                    assetResponseObj = assetManagementService.getAsset(assetRequestObj);
                    if(assetResponseObj.getMessage() != null && !(assetResponseObj.getMessage()).isEmpty()){
                        assetSaveResponseObj.setMessage(assetResponseObj.getMessage());
                        assetSaveResponseObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
                        return assetSaveResponseObj;
                    }
                }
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
                toolUsageReqObjTemp.setWhoModified(req.getWhoModified());
                toolUsageReqObjTemp.setStepOrder(req.getStepOrder());
                toolUsageReqObjTemp.setStepOrderSub(req.getStepOrderSub());

                toolUsageInfoReqObj.add(toolUsageReqObjTemp);
            }
        }
        assetUsageSaveRequestList.setAssetUsages(toolUsageInfoReqObj);
        
        assetSaveResponseObj = assetManagementService.updateAssetUsageIPs(assetUsageSaveRequestList);
        return assetSaveResponseObj;
     }
     
     
    public HanHeldCheckInToolGetBUResponseDTO getBusinessUnitForCheckIn(HandHeldCheckInToolGetBURequestDTO req, String remoteHost, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        HanHeldCheckInToolGetBUResponseDTO getBuRequestObj = new HanHeldCheckInToolGetBUResponseDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        String businessUnit,loginId;
        
        if((loginUserObj.getMessage()).contains("Invalid")){
            getBuRequestObj.setMessage("Invalid LoginId");
            getBuRequestObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return getBuRequestObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        
        getBuRequestObj.setLoginId(loginId);
        getBuRequestObj.setBusinessUnit(businessUnit);
        getBuRequestObj.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        
        return getBuRequestObj;
    
    }
    
    public AssetUsageIpSnResponseListDTO getHandHeldToolUsageOperationAndIpSn(HandHeldToolUsageGetOperationRequestDTO req, String remoteHost, String absoluteContexPath) throws Exception{
        UserLoginResponseDTO loginUserObj;
        UserLoginRequestDTO loginRequestObj = new UserLoginRequestDTO();
        AssetUsageIpSnResponseListDTO toolUsageOperationAndIpSnResponseListObj = new AssetUsageIpSnResponseListDTO();
        loginRequestObj.setLoginId(req.getLoginId());
        loginRequestObj.setRemoteHost(remoteHost);
        loginUserObj = validateLoginIdAndGetUserObj(loginRequestObj,absoluteContexPath);
        String businessUnit,loginId;
        
        if((loginUserObj.getMessage()).contains("Invalid")){
            toolUsageOperationAndIpSnResponseListObj.setMessage("Invalid LoginId");
            toolUsageOperationAndIpSnResponseListObj.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return toolUsageOperationAndIpSnResponseListObj;
        }
        
        businessUnit = loginUserObj.getDefaultBU();
        loginId = loginUserObj.getLoginId();
        
        HandHeldToolUsageGetOperationResponseDTO toolUsageGetOperationResponseObj = getAssetUsageOperations(req.getWorkOrder(), businessUnit, req.getStepOrder());
        AssetUsageIpSnRequestDTO assetIpSnRequestObj = new AssetUsageIpSnRequestDTO();
        assetIpSnRequestObj.setBusinessUnit(businessUnit);
        assetIpSnRequestObj.setOperationCode(toolUsageGetOperationResponseObj.getOperationCode());
        assetIpSnRequestObj.setStepOrder(req.getStepOrder());
        assetIpSnRequestObj.setSubStepOrder(toolUsageGetOperationResponseObj.getStepOrderSub());
        assetIpSnRequestObj.setWorkOrder(req.getWorkOrder());
        
        toolUsageOperationAndIpSnResponseListObj  = assetManagementService.getAssetUsageIpSns(assetIpSnRequestObj);
        toolUsageOperationAndIpSnResponseListObj.setOperationCode(toolUsageGetOperationResponseObj.getOperationCode());
        toolUsageOperationAndIpSnResponseListObj.setStepOrderSub(toolUsageGetOperationResponseObj.getStepOrderSub());
        toolUsageOperationAndIpSnResponseListObj.setLoginId(loginId);
        toolUsageOperationAndIpSnResponseListObj.setBusinessUnit(businessUnit);
        
        return toolUsageOperationAndIpSnResponseListObj;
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
    
    private UserLoginResponseDTO  validateLoginIdAndGetUserObj(UserLoginRequestDTO req, String absoluteContexPath) throws Exception{
    
        UserLoginResponseDTO loginResponseObj;
        String propFile;
        String dir = absoluteContexPath+ File.separator+"WEB-INF"+File.separator+"parse"+File.separator;
        File dirObj = new File(dir);
        
        File[] fileList = dirObj.listFiles(new FilenameFilter() { 
                     public boolean accept(File dirObj, String filename)
                          { return filename.equals("parsing.properties.en_US"); }
            } );
        
        if(fileList != null){
            propFile = fileList[0].getName();
           
        }
        else{
            propFile = "parsing.properties.en_US";
        }
        
        File file = new File(dir+propFile);
        Properties properties = new Properties();
        FileInputStream fileInput = new FileInputStream(file);
        properties.load(fileInput);
        
        Enumeration enuKeys = properties.keys();
        String key = (String) enuKeys.nextElement();
        String value = properties.getProperty(key);
        
        String originalLoginId = (req.getLoginId()).substring(Integer.parseInt(value));
        req.setLoginId(originalLoginId);
        loginResponseObj = userService.login(req, false, "IFRAME", absoluteContexPath);
        
        return loginResponseObj;
    }
            
    private Boolean validateLocationCode(LocationCodeRequestDTO req, String locationCode){
        LocationCodeResponseListDTO locationCodeList;
        locationCodeList = locationService.getLocationCodes(req);
        return (locationCodeList.getLocationCodes()).contains(locationCode);
    }
            
}
