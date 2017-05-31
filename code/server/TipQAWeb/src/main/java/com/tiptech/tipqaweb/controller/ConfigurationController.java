/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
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

@RestController(value = "ConfigurationController")
public class ConfigurationController {
    final static Logger logger = LogManager.getLogger(HandHeldAssetManagementController.class);

    @Autowired

    
    @RequestMapping(value = "/configuration/supplierType/list", method = RequestMethod.PUT)
    public SupplierTypeListingResponseDTO updateLocations(@RequestBody CodeRequestDTO req) {
        SupplierTypeListingResponseDTO response;
        try {
            response = null;
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SupplierTypeListingResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
