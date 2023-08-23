// LINT_TAG B3BB363CC47B600D9F275C32CEE4F0EA5992DFCDE095B4CF3958D357E0D26AF0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.service.LicenseService;
import java.net.InetAddress;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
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

@RestController(value = "LicenseController")
public class LicenseController {

    final static Logger logger = LogManager.getLogger(LicenseController.class);
    
    @Autowired
    private LicenseService licenseService;

    @Autowired
    private ServletContext context;
    
    public LicenseController() {
    }

    @RequestMapping(value = "/verifyLicenseTest", method = RequestMethod.PUT)
    public LicenseResponseDTO getLicenseRequirement(@RequestBody LicenseRequestDTO licenseRequestDTO, HttpServletRequest request) {
        LicenseResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (licenseRequestDTO != null && licenseRequestDTO.validate()) {
                System.out.println("HttpServletRequest Host Name: " + request.getRemoteHost());
                System.out.println("HttpServletRequest Host Address: " + request.getRemoteAddr());
                System.out.println("HttpServletRequest Host User: " + request.getRemoteUser());
                System.out.println("HttpServletRequest Requested Session ID: " + request.getRequestedSessionId());
                System.out.println("HttpServletRequest Requested URL: " + request.getRequestURL().toString());
                System.out.println("HttpServletRequest Protocol: " + request.getProtocol());

                InetAddress addr = InetAddress.getByName(request.getRemoteHost());
                System.out.println("InetAddress Host Address: " + addr);
                String hostName = addr.getHostName();
                System.out.println("InetAddress Host Name: " + hostName);
                System.out.println("InetAddress CanonicalHostName: " + addr.getCanonicalHostName());
                licenseRequestDTO.setClient(request.getRemoteHost());
                response = licenseService.verifyLicenseTest(
                        licenseRequestDTO, context.getRealPath(""));
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LicenseResponseDTO();
            response.setMessage(e.getMessage());

        }
        return response;
    }

}