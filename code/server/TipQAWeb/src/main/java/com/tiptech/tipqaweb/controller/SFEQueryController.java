/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.SFEQueryService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Paul
 */
@RestController(value = "SFEQueryController")
public class SFEQueryController {

    final static Logger logger = LogManager.getLogger( SFEQueryController.class );

    @Autowired
    private SFEQueryService sfeQueryService;

    @Autowired
    private UserInfo userInfo;

    @RequestMapping( value = "sfquery/getSetup", method = RequestMethod.PUT )
    public SFQuerySetupResponseDTO getSetup ( HttpServletRequest request ) {
        SFQuerySetupResponseDTO response;
        String remoteHost = request.getRemoteHost();
        try {
            response = sfeQueryService.getSetup( remoteHost );
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SFQuerySetupResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/saveUserQuery", method = RequestMethod.PUT )
    public SFQuerySaveUserResponseDTO saveUserQuery ( @RequestBody SFQuerySaveUserRequestDTO req ) {
        SFQuerySaveUserResponseDTO response;
        try {
            response = sfeQueryService.saveUserQuery( req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new SFQuerySaveUserResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/deleteUserQuery", method = RequestMethod.PUT )
    public SFQueryDeleteUserResponseDTO deleteUserQuery ( @RequestBody SFQueryDeleteUserRequestDTO req ) {
        SFQueryDeleteUserResponseDTO response;
        try {
            response = sfeQueryService.deleteUserQuery( req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new SFQueryDeleteUserResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/saveMachineQuery", method = RequestMethod.PUT )
    public SFQuerySaveMachineResponseDTO saveMachineQuery ( @RequestBody SFQuerySaveMachineRequestDTO req, HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        SFQuerySaveMachineResponseDTO response;
        try {
            response = sfeQueryService.saveMachineQuery( machineName, req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new SFQuerySaveMachineResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/deleteMachineQuery", method = RequestMethod.PUT )
    public SFQueryDeleteMachineResponseDTO deleteMachineQuery ( @RequestBody SFQueryDeleteMachineRequestDTO req, HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        SFQueryDeleteMachineResponseDTO response;
        try {
            response = sfeQueryService.deleteMachineQuery( machineName, req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new SFQueryDeleteMachineResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sfquery/getSavedQueries", method = RequestMethod.PUT )
    public SFQueryGetSavedResponseDTO getSavedQueries ( HttpServletRequest request ) {
        String machineName = request.getRemoteHost();
        SFQueryGetSavedResponseDTO response;
        try {
            response = sfeQueryService.getSavedQueries( machineName );
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SFQueryGetSavedResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
}
