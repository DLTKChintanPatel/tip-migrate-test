// LINT_TAG 18CE90FCD022895EBBEB1D9CBD4DF4E77634CD1D20A5BE1BC14549599B7F84DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpTypeBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpTypeSaveDeleteRequestDTO;
import com.tiptech.tipqaservices.service.IpTypeService;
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

@RestController(value = "IpTypeController")
public class IpTypeController {
    
    final static Logger logger = LogManager.getLogger(IpTypeController.class);
    
    @Autowired
    private IpTypeService ipTypeService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/ip/saveIpdateDeleteIpType", method = RequestMethod.PUT)
    public @ResponseBody
    IpTypeSaveDeleteRequestDTO saveDeleteIpTypeRecord(@RequestBody IpTypeSaveDeleteRequestDTO aRequest) {
        IpTypeSaveDeleteRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpType478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ipTypeService.saveDeleteIpTypeRecord(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpTypeSaveDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ip/getIpTypeHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    InspectTypeListResponseDTO getIpTypeHistoryList(@RequestBody IpTypeBaseRequestDTO aRequest) {
        InspectTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpType478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ipTypeService.getIpTypeHistoryList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
