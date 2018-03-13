package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEQueryDAO;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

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
    private QueryDAO queryDAO;
    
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
    
    public SFQuerySaveMachineResponseDTO saveMachineQuery ( String remoteHost, SFQuerySaveMachineRequestDTO req ) throws Exception {
        SFQuerySaveMachineResponseDTO response = new SFQuerySaveMachineResponseDTO();
        if ( StringUtils.isEmpty( req.getName() )) {
            
        }
        String name = req.getName();
        if ( !name.endsWith( "(M)") ) {
            name = name + " (M)";
        }
        
        boolean result = sfeQueryDAO.saveMachineQuery( remoteHost, name, userInfo.getLoginId(), userInfo.getBusinessUnit(), req.getConditions() );
        response.setSuccess( result );
        
        return response;
    }
    
    public SFQueryDeleteMachineResponseDTO deleteMachineQuery ( String remoteHost, SFQueryDeleteMachineRequestDTO req ) {
        return new SFQueryDeleteMachineResponseDTO();
    }
    
    public SFQueryGetSavedResponseDTO getSavedQueries ( String remoteHost ) {
        
        SFQueryGetSavedResponseDTO response = new SFQueryGetSavedResponseDTO();
        
        List<QSavedQuery> wolist = queryDAO.getSavedQueries( userInfo.getLoginId(), "SFE_WO" );
        List<QSavedQueryDTO> woDtoList = new ArrayList<>();
        for ( QSavedQuery rec : wolist ) {
            QSavedQueryDTO dto = new QSavedQueryDTO();
            BeanUtils.copyProperties( rec, dto );
            dto.setqMachine( "F" );
            woDtoList.add( dto );
        }
        
        List<QSavedQuery> tilist = queryDAO.getSavedQueries( userInfo.getLoginId(), "SFE_TI" );
        List<QSavedQueryDTO> tiDtoList = new ArrayList<>();
        for ( QSavedQuery rec : tilist ) {
            QSavedQueryDTO dto = new QSavedQueryDTO();
            BeanUtils.copyProperties( rec, dto );
            dto.setqMachine( "F" );
            tiDtoList.add( dto );
        }
        
        QSavedQueryDTO dto = sfeQueryDAO.getMachineQuery( remoteHost, userInfo.getBusinessUnit() );
        if ( dto != null) {
            tiDtoList.add(dto);
        }
        
        response.setWoList( woDtoList );
        response.setTiList( tiDtoList );
        
        return response;
    }
}
