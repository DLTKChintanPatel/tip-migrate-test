// LINT_TAG 439EAB4D63905065447615ACAA86533A70533F040C57AB46018C323DD97D73D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import com.tiptech.tipqaservices.service.SFEQueryService;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Paul
 */
@RestController( value = "SFEQueryController" )
public class SFEQueryController {

    final static Logger logger = LogManager.getLogger( SFEQueryController.class );

    @Autowired
    private SFEQueryService sfeQueryService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping( value = "sfquery/getSetup", method = RequestMethod.PUT )
    public SFQuerySetupResponseDTO getSetup ( HttpServletRequest request ) {
        SFQuerySetupResponseDTO response;
        String remoteHost = request.getRemoteHost();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = sfeQueryService.getSetup(remoteHost);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SFQuerySetupResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/saveUserQuery", method = RequestMethod.PUT )
    public QuerySaveResponseDTO saveUserQuery ( @RequestBody QuerySaveRequestDTO req ) {
        QuerySaveResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = sfeQueryService.saveUserQuery(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new QuerySaveResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/saveMachineQuery", method = RequestMethod.PUT )
    public SFQueryMachineResponseDTO saveMachineQuery ( @RequestBody SFQuerySaveMachineRequestDTO req, HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        SFQueryMachineResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = sfeQueryService.saveMachineQuery(machineName, req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new SFQueryMachineResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/deleteMachineQuery", method = RequestMethod.PUT )
    public SFQueryMachineResponseDTO deleteMachineQuery ( HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        SFQueryMachineResponseDTO response;
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = sfeQueryService.deleteMachineQuery(machineName);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SFQueryMachineResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/getSavedQueries", method = RequestMethod.PUT )
    public SFQueryGetSavedResponseDTO getSavedQueries ( HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        SFQueryGetSavedResponseDTO response;
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = sfeQueryService.getSavedQueries(machineName);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SFQueryGetSavedResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
}

