/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.LicenseResponseDTO;
import com.tiptech.tipqaweb.dto.LicenseRequestDTO;
import com.tiptech.tipqaweb.service.LicenseService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author mob
 * Input and Output Communication
 * 
 * Login
 * User changes module
 * 
 * Warning User
 * Terminate session/user
 * Update License object in data model to indicate if that module is licensed
 */

@RestController
public class LicenseController {

    final static Logger logger = LogManager.getLogger(LicenseController.class);
    
    @Autowired
    private LicenseService licenseService;

    public LicenseController() {
    }

    @RequestMapping(value = "/verifyLicenseTest", method = RequestMethod.PUT)
    public LicenseResponseDTO getLicenseRequirement(@RequestBody LicenseRequestDTO licenseRequestDTO) {
        try {
            LicenseResponseDTO resp = licenseService.verifyLicenseTest(licenseRequestDTO);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            LicenseResponseDTO response = new LicenseResponseDTO();
            response.setMessage("License service failed due to unexpected exception: " + e.getMessage());
            return response;
        }
    }

}