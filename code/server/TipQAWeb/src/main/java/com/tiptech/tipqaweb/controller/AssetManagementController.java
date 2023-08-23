// LINT_TAG A870C786DFE25BA55855FED06CF6BFEBAEAF8FA1D71724EC3784B50FB9BA3B56
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.AssetResponseDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnRequestDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.GtStatusRequestDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationRequestDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseListDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseListDTO;
import com.tiptech.tipqaservices.service.AssetManagementService;
import com.tiptech.tipqaservices.service.LocationService;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.Map;

/**
 *
 * @author mob
 */

@RestController(value = "AssetManagementController")
public class AssetManagementController {
    
    final static Logger logger = LogManager.getLogger(AssetManagementController.class);

    @Autowired
    AssetManagementService assetManagementService;

    @Autowired
    LocationService locationCodeService;

    @Autowired
    private HttpSession httpSession;

    /**
     * NO REFERENCES TO ANY OF BELOW ENDPOINTS IN IFRAME 4/3/2023
     * ADD ACCESS CONTROL MAP WHEN USING
     */

    @RequestMapping(value = "/AssetManagement/getLocationCodes", method = RequestMethod.PUT)
    public LocationCodeResponseListDTO getLocationCodes(@RequestBody LocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = locationCodeService.getLocationCodes(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new LocationCodeResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/updateLocations", method = RequestMethod.PUT)
    public AssetSaveResponseDTO updateLocations(@RequestBody AssetSaveRequestListDTO req) {
        AssetSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.updateAssetLocations(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
                        
    /**
     *
     * @param req AssetRequestDTO
     * @return Asset
     */
    @RequestMapping(value = "/AssetManagement/getAsset", method = RequestMethod.PUT)
    public AssetResponseDTO getAsset(@RequestBody AssetRequestDTO req) {
        AssetResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getAsset(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/checkOutAssets", method = RequestMethod.PUT)
    public AssetSaveResponseDTO checkOutAssets(@RequestBody AssetSaveRequestListDTO req) {
        AssetSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null  && req.validate()) {
                    response = assetManagementService.checkOutAssets(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/checkInAssets", method = RequestMethod.PUT)
    public AssetSaveResponseDTO checkInAssets(@RequestBody AssetSaveRequestListDTO req, HttpServletRequest request) {
        AssetSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.checkInAssets(req, null, null, null, request.getSession().getId());
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/getGtStatuses", method = RequestMethod.PUT)
    public GtStatusResponseListDTO getGtStatuses(@RequestBody GtStatusRequestDTO req) {
        GtStatusResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getGtStatuses(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtStatusResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
                        
    @RequestMapping(value = "/AssetManagement/getGtToolCriticalities", method = RequestMethod.PUT)
    public GtToolCriticalityResponseListDTO getGtToolCriticalities(@RequestBody GtToolCriticalityRequestDTO req) {
        GtToolCriticalityResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getGtToolCriticalities(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtToolCriticalityResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/getStockRoomLocations", method = RequestMethod.PUT)
    public StockRoomLocationResponseListDTO getStockRoomLocations(@RequestBody StockRoomLocationRequestDTO req) {
        StockRoomLocationResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getStockRoomLocations(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new StockRoomLocationResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/getWorkOrderOperations", method = RequestMethod.PUT)
    public WorkOrderOperationResponseListDTO getWorkOrderOperations(@RequestBody WorkOrderOperationRequestDTO req) {
        WorkOrderOperationResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getWorkOrderOperations(req);

                    if (response.getMessageType().equals(MESSAGE_TYPE.ERROR) && !isNullorEmpty(response.getMessage())) {
                        String workOrder = req.getWorkOrder();
                        workOrder = workOrder.substring(3); //GE's workOrder bar codes may have 3 char appended, so try again.
                        req.setWorkOrder(workOrder);
                        response = assetManagementService.getWorkOrderOperations(req);
                    }
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new WorkOrderOperationResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/updateAssetsUsageWO", method = RequestMethod.PUT)
    public AssetSaveResponseDTO updateAssetsUsageWO(@RequestBody AssetUsageSaveRequestListDTO req) {
        AssetSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.updateAssetUsageWOs(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/AssetManagement/getAssetUsageIpSns ", method = RequestMethod.PUT)
    public AssetUsageIpSnResponseListDTO getAssetUsageIpSns(@RequestBody AssetUsageIpSnRequestDTO req) {
        AssetUsageIpSnResponseListDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.getAssetUsageIpSns(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetUsageIpSnResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;      
    }
    
    
    //@RequestMapping(value = "/AssetManagement/getAssetUsageIpCriteria ", method = RequestMethod.PUT)
    //public List<AssetUsageIpCriteriaResponseDTO> getAssetUsageIpCriteria(@RequestBody AssetUsageIpCriteriaRequestDTO assetUsageIpCriteriaRequestDTO)
    
    @RequestMapping(value = "/AssetManagement/updateAssetsUsageIP", method = RequestMethod.PUT)
    public AssetSaveResponseDTO updateAssetsUsageIP(@RequestBody AssetUsageSaveRequestListDTO req) {
        AssetSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = assetManagementService.updateAssetUsageIPs(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new AssetSaveResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
