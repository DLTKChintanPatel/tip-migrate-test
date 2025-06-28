// LINT_TAG CBA00AF55EC3431A3962FFE2067983331C6033A8E183524E22F7C66ECBE6C233
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ExportLicenseAuditTrailListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseListDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseQueryRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateResponseDTO;
import com.tiptech.tipqaservices.service.ExportLicenseService;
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

@RestController( value = "ExportLicenseController" )
public class ExportLicenseController {
    
    final static Logger logger = LogManager.getLogger( ExportLicenseController.class );
    
    @Autowired
    private ExportLicenseService exportLicenseService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping( value = "exportLicense/query", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseListDTO getExportLicenseQueryResult(@RequestBody ExportLicenseQueryRequestDTO req){
        ExportLicenseListDTO response = new ExportLicenseListDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = exportLicenseService.getExportLicenseQueryResult(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseListDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "exportLicense/get", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseGetResponseDTO getExportLicenseData(@RequestBody ExportLicenseGetRequestDTO req){
        ExportLicenseGetResponseDTO response = new ExportLicenseGetResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = exportLicenseService.getExportLicenseData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseGetResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "exportLicense/update", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseUpdateResponseDTO updateExportLicense(@RequestBody ExportLicenseUpdateRequestDTO req){
        ExportLicenseUpdateResponseDTO response = new ExportLicenseUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = exportLicenseService.updateExportLicense(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseUpdateResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "exportLicense/auditTrailList", method = RequestMethod.PUT )
    public @ResponseBody ExportLicenseAuditTrailListResponseDTO getExportLicenseAuditTrail(@RequestBody ExportLicenseGetRequestDTO req){
        ExportLicenseAuditTrailListResponseDTO response = new ExportLicenseAuditTrailListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = exportLicenseService.getExportLicenseAuditTrailList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ExportLicenseAuditTrailListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

}
