/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FactoryCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.service.FactoryService;
import com.tiptech.tipqaservices.service.FracasIdentifierService;
import com.tiptech.tipqaservices.service.LocationService;
import static com.tiptech.tipqaweb.controller.AuditController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "CommonServerCallsController")
public class CommonServerCallsController {
    final static Logger logger = LogManager.getLogger(AuditController.class);
 
    @Autowired
    private LocationService locationCodeService;
    
    @Autowired
    private FactoryService factoryService;
    
    @Autowired
    private FracasIdentifierService fracasIdentifierService;
    

    public CommonServerCallsController() {
    }
    
    @RequestMapping(value = "/getLocationCodesBasedOnModule", method = RequestMethod.PUT)
    public LocationCodeResponseListDTO getLocationCodesListBasedOnModule(@RequestBody LocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = null;
        try {
             response = locationCodeService.getLocationCodesBasedOnModule(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new LocationCodeResponseListDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getFactoryCodesBasedOnModule", method = RequestMethod.PUT)
    public FactoryCodeListResponseDTO getFactoryCodesListBasedOnModule(@RequestBody FactoryCodeListRequestDTO req) {
        FactoryCodeListResponseDTO response = null;
        try {
             response = factoryService.getFactoryCodesBasedOnModule(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FactoryCodeListResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getActiveorDeactiveFracasIdentifierList", method = RequestMethod.PUT)
    public FracasIdentifierListResponseDTO getActiveorDeactiveFracasIdentifiers(@RequestBody BaseRequestDTO req) {
        FracasIdentifierListResponseDTO response = null;
        try {
             response = fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FracasIdentifierListResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
