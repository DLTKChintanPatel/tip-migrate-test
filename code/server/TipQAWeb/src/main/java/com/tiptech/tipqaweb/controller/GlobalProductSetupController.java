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

}
