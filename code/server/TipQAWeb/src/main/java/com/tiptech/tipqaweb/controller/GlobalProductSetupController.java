// LINT_TAG 5EAB895313A77331ABF3A41800655FA347019FFFCD045423C7DA4B0434AA31D6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import com.tiptech.dela.config.BYOKConfigurationService;
import com.tiptech.tipqadatamodel.domain.GSetup;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "GlobalProductSetupController")
public class GlobalProductSetupController {

    final static Logger logger = LogManager.getLogger(GlobalProductSetupController.class);

    @Autowired
    private GlobalProductSetupService globalProductSetupService;

    @Autowired(required = false)
    private BYOKConfigurationService byokConfigurationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "gSetup/get", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupDTO getGSetup(HttpServletRequest request) {
        GSetupDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326", "ACfrmGSetup332", "ACtsAcBumInterface487"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = globalProductSetupService.getGSetup(request.getRemoteHost(), request.getSession().getId());
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSetupDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gSetup/update", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupDTO updateGSetup(@RequestBody GSetupDTO request, HttpServletRequest hreq) {
        GSetupDTO response = new GSetupDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGSetup332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = globalProductSetupService.updateGSetup(request, hreq.getRemoteHost(), hreq.getSession().getId());
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSetupDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gSetup/hist", method = RequestMethod.PUT)
    public @ResponseBody GSetupHistDTO getGSetupHist(HttpServletRequest request) {
        GSetupHistDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGSetup332"};
        try {
//            if (req != null && req.validate()) {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = globalProductSetupService.getGSetupHist(request.getRemoteHost(), request.getSession().getId());
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GSetupHistDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getDmViewerGridConfigFromGSetup", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupDTO getDmViewerGridConfigFromGSetup(HttpServletRequest request) {
        GSetupDTO response;
        try {
            response = globalProductSetupService.getGSetup();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSetupDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    /**
     * Refresh BYOK configuration from G_SETUP table
     * Called after admin saves BYOK settings in UI config screen
     *
     * @param request HTTP request
     * @return Response with refresh status
     */
    @RequestMapping(value = "gSetup/refreshBYOK", method = RequestMethod.POST)
    public @ResponseBody
    Map<String, Object> refreshBYOKConfig(HttpServletRequest request) {
        Map<String, Object> response = new java.util.HashMap<>();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGSetup332"};

        try {
            // Check admin access
            if (!StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response.put("success", false);
                response.put("message", "Unauthorized: Admin access required");
                logger.warn("BYOK config refresh attempted by unauthorized user: {}", request.getRemoteUser());
                return response;
            }

            // Check if BYOK service is available
            if (byokConfigurationService == null) {
                response.put("success", false);
                response.put("message", "BYOK Configuration Service not available (dela-context.xml not loaded)");
                logger.warn("BYOK refresh requested but service not available");
                return response;
            }

            // Refresh configuration
            logger.info("BYOK Config: Manual refresh requested by user: {}", request.getRemoteUser());
            GSetup refreshedConfig = byokConfigurationService.refreshConfig();

            if (refreshedConfig != null) {
                response.put("success", true);
                response.put("message", "BYOK configuration refreshed successfully");
                response.put("gsetupSn", refreshedConfig.getGsetupSn());
                response.put("revisionDate", refreshedConfig.getRevisionDate());
                response.put("revisedBy", refreshedConfig.getRevisedBy());
                response.put("cacheStats", byokConfigurationService.getCacheStats());

                logger.info("BYOK Config: Successfully refreshed - SN={}, RevisedBy={}",
                    refreshedConfig.getGsetupSn(), refreshedConfig.getRevisedBy());
            } else {
                response.put("success", false);
                response.put("message", "Failed to load G_SETUP record (check database)");
                logger.error("BYOK Config: Refresh failed - G_SETUP query returned null");
            }

        } catch (Exception e) {
            logger.error("BYOK Config: Refresh failed with exception: {}", e.getMessage(), e);
            response.put("success", false);
            response.put("message", "Refresh failed: " + e.getMessage());
        }

        return response;
    }

}
