// LINT_TAG 25E4EC4CD52BD1759AC8FB51BABFA8AC1FE4BEDE85C5ED90463E6A6D0354631A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ExportLicenseGetRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseListDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseQueryRequestDTO;
import com.tiptech.tipqaservices.service.ExportLicenseService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController( value = "ExportLicenseController" )
public class ExportLicenseController {
    
    final static Logger logger = LogManager.getLogger( ExportLicenseController.class );
    
    @Autowired
    private ExportLicenseService exportLicenseService;
    
    @RequestMapping( value = "exportLicense/query", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseListDTO getExportLicenseQueryResult(@RequestBody ExportLicenseQueryRequestDTO req){
        ExportLicenseListDTO response = new ExportLicenseListDTO();
        try {
            if (req != null && req.validate()) {
                response = exportLicenseService.getExportLicenseQueryResult( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseListDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "exportLicense/get", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseGetResponseDTO getExportLicenseQueryResult(@RequestBody ExportLicenseGetRequestDTO req){
        ExportLicenseGetResponseDTO response = new ExportLicenseGetResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = exportLicenseService.getExportLicenseQueryResult( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseGetResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

}
