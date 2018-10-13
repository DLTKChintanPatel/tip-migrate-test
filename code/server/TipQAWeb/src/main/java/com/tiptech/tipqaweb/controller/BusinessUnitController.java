// LINT_TAG 40925EDB15E4F9A737DAA8A84EC64F8B9649A042934287ACF5FE190BBEFEC192
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BusinessUnitListResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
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
}
