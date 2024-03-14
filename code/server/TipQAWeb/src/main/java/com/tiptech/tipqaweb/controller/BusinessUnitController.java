// LINT_TAG B9CE4AE57AAB56F38AC18A5CBE85F7270A66EA2BB1CB4652175D45CD23285D18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AllowedBusinessUnitList;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.getToolForBuCreateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BusinessUnitListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
/**
 *
 * @author Dhaivat
 */
@RestController(value = "BusinessUnitController")
public class BusinessUnitController {
    
    final static Logger logger = LogManager.getLogger(BusinessUnitController.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getAllBusinessUnitObjList", method = RequestMethod.PUT)
    public @ResponseBody BusinessUnitListResponseDTO getAllBusinessUnitList() {
        BusinessUnitListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcBum332"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = businessUnitService.getAllBusinessUnitList();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BusinessUnitListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateBusinessUnit", method = RequestMethod.PUT)
    public @ResponseBody SaveOrUpdateBusinessUnitRequestDTO saveOrUpdateBusinessUnit(@RequestBody SaveOrUpdateBusinessUnitRequestDTO request) {
        SaveOrUpdateBusinessUnitRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcBum332"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = businessUnitService.saveOrUpdateBusinessUnit(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(NullPointerException n) {
            logger.error(n.getMessage(), n);
            response = new SaveOrUpdateBusinessUnitRequestDTO();
            response.setMessage("NULL_POINTER_EXCEPTION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateBusinessUnitRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/getToolForBuCreate", method = RequestMethod.PUT)
    public @ResponseBody getToolForBuCreateRequestDTO getToolForBuCreate(@RequestBody BaseRequestDTO request) {
        getToolForBuCreateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcBum332"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = businessUnitService.getToolForBuCreate(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new getToolForBuCreateRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    @RequestMapping(value = "/getBusinessUnitHistory", method = RequestMethod.PUT)
    public @ResponseBody BusinessUnitListResponseDTO getBusinessUnitHistory(@RequestBody BaseRequestDTO request) {
        BusinessUnitListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcBum332"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = businessUnitService.getBusinessUnitHistory(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BusinessUnitListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "bu/getBusinessUnitHistory", method = RequestMethod.PUT)
    public @ResponseBody AllowedBusinessUnitList getAllowedBusinessUnitList(@RequestBody BaseRequestDTO request) {
        AllowedBusinessUnitList response = new AllowedBusinessUnitList();
        try{
            List<String> businessUnitList = businessUnitService.getExtendedBusinessUnitList(request.getBusinessUnit());
            response.setBusinessUnitList(businessUnitList);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

}
