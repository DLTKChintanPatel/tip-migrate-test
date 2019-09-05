// LINT_TAG F847B2BCECFB6A3A73060F9D14DD8C1F8F4CC659DA689E1F1781CCE71BB31645
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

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

/**
 *
 * @author Dhaivat
 */
@RestController(value = "BusinessUnitController")
public class BusinessUnitController {
    
    final static Logger logger = LogManager.getLogger(BusinessUnitController.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @RequestMapping(value = "/getAllBusinessUnitObjList", method = RequestMethod.PUT)
    public @ResponseBody BusinessUnitListResponseDTO getAllBusinessUnitList() {
        BusinessUnitListResponseDTO response = null;
        try{
            response = businessUnitService.getAllBusinessUnitList();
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
        try{
            response = businessUnitService.saveOrUpdateBusinessUnit(request);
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
        try{
            response = businessUnitService.getToolForBuCreate(request);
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
        try{
            response = businessUnitService.getBusinessUnitHistory(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BusinessUnitListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
}
