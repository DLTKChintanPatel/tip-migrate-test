// LINT_TAG 945F3EA7BFF5322AD472BCB490833465C9DD67C3E03EA3BA027053021F8A7C00
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "GlobalProductSetupController")
public class GlobalProductSetupController {
    
    final static Logger logger = LogManager.getLogger(GlobalProductSetupController.class);
    
    @Autowired
    private GlobalProductSetupService globalProductSetupService;
    
    @RequestMapping( value = "gSetup/get", method = RequestMethod.PUT )
    public @ResponseBody GSetupDTO getGSetup(){
        GSetupDTO response;
        try {
//            if (req != null && req.validate()) {
                response = globalProductSetupService.getGSetup( );
//            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GSetupDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "gSetup/update", method = RequestMethod.PUT )
    public @ResponseBody GSetupDTO updateGSetup(@RequestBody GSetupDTO request ){
        GSetupDTO response = new GSetupDTO();
        try {
            response = globalProductSetupService.updateGSetup( request );
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GSetupDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "gSetup/hist", method = RequestMethod.PUT )
    public @ResponseBody GSetupHistDTO getGSetupHist(){
        GSetupHistDTO response;
        try {
//            if (req != null && req.validate()) {
                response = globalProductSetupService.getGSetupHist( );
//            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GSetupHistDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

}
