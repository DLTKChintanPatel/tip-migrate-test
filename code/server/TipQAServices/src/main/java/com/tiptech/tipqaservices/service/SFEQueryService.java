package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SFEQueryDAO;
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
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
/**
 *
 * @author Paul
 */
@Service( value = "SFEQueryService" )
@Scope( "singleton" )
public class SFEQueryService {
    
    final static Logger logger = LogManager.getLogger( SFEQueryService.class );
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private SFEQueryDAO sfeQueryDAO;
    
    @Autowired
    private UserInfo userInfo;

    public SFQuerySaveUserResponseDTO saveUserQuery ( SFQuerySaveUserRequestDTO req ) {
        return new SFQuerySaveUserResponseDTO();
    }

    public SFQueryDeleteUserResponseDTO deleteUserQuery ( SFQueryDeleteUserRequestDTO req ) {
        return new SFQueryDeleteUserResponseDTO();
    }

    public SFQuerySetupResponseDTO getSetup ( String remoteHost ) throws Exception {
        SFQuerySetupResponseDTO response = new SFQuerySetupResponseDTO();
        
        response.setWoSetup( queryService.getQuerySetup( "SFE_WO" ) );
        response.setTiSetup( queryService.getQuerySetup( "SFE_TI" ) );
        
        return response;
    }

    public SFQuerySaveMachineResponseDTO saveMachineQuery ( String remoteHost, SFQuerySaveMachineRequestDTO req ) {
        return new SFQuerySaveMachineResponseDTO();
    }

    public SFQueryDeleteMachineResponseDTO deleteMachineQuery ( String remoteHost, SFQueryDeleteMachineRequestDTO req ) {
        return new SFQueryDeleteMachineResponseDTO();
    }

    public SFQueryGetSavedResponseDTO getSavedQueries ( String remoteHost, SFQueryGetSavedRequestDTO req ) {
        return new SFQueryGetSavedResponseDTO();
    }
}
