// LINT_TAG DC2307AC873E7035BF8982739C91EBFFA66948866348452938B012FAF70C927E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.IPSetupResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.service.IpGlobalParamsSetupService;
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

/**
 *
 * @author Dhaivat
 */

@RestController(value = "IpProductSetupController")
public class IpProductSetupController {
    final static Logger logger = LogManager.getLogger(IpProductSetupController.class);
    
    @Autowired
    private IpGlobalParamsSetupService ipGlobalParamsSetupService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/ipsetup/getIpSetupHistoryList", method = RequestMethod.PUT)
    public @ResponseBody IpSetupListResponseDTO getIpSetupHistoryList(@RequestBody BaseRequestDTO req){
        IpSetupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSetup478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return ipGlobalParamsSetupService.getIpSetupList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new IpSetupListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ipsetup/saveUpdateIpSetup", method = RequestMethod.PUT)
    public @ResponseBody IpSetupUpdateRequestDTO saveUpdateIpSetup(@RequestBody IpSetupUpdateRequestDTO req){
        IpSetupUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSetup478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return ipGlobalParamsSetupService.saveUpdateIpSetup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new IpSetupUpdateRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ipsetup/getIpSetup", method = RequestMethod.PUT)
    public @ResponseBody IPSetupResponseDTO getIpGlobalSetupParam(@RequestBody BaseRequestDTO req) {
        IPSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSkipLot121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return ipGlobalParamsSetupService.getIpGlobalSetupParam(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new IPSetupResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
