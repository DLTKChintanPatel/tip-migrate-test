// LINT_TAG FE8A0140A4251787A515C79D523F1FEDC38B509D71F9078884CEF1F8AA5BA567
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEQueryDAO;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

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
    
    public QuerySaveResponseDTO saveUserQuery ( QuerySaveRequestDTO req ) {
        QuerySaveResponseDTO response = new QuerySaveResponseDTO();
        
        if ( "T".equals( req.getqDefault() ) ) {
            int cnt = queryDAO.clearDefaultQuery(userInfo.getLoginId(), "SFE_WO" );
            cnt += queryDAO.clearDefaultQuery(userInfo.getLoginId(), "SFE_TI" );
            logger.debug("saveUserQuery cleared: " + Integer.toString( cnt ) );
        }
        
        QSavedQuery sq = queryDAO.saveQuery(userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(), req.getqDefault(), req.getConditions(), req.getSavePublic(), userInfo.getBusinessUnit());
        response.setId(sq.getId());
        
        return response;
    }
    
    public SFQuerySetupResponseDTO getSetup ( String remoteHost ) throws Exception {
        SFQuerySetupResponseDTO response = new SFQuerySetupResponseDTO();
        
        response.setWoSetup( queryService.getQuerySetup( "SFE_WO" ) );
        response.setTiSetup( queryService.getQuerySetup( "SFE_TI" ) );
        
        return response;
    }
    
    public SFQueryMachineResponseDTO saveMachineQuery ( String remoteHost, SFQuerySaveMachineRequestDTO req ) throws Exception {
        SFQueryMachineResponseDTO response = new SFQueryMachineResponseDTO();
        String name = req.getName();
        if ( !name.endsWith( "(M)") ) {
            if ( name.length() > 50 ) {
                name = name.substring( 0, 50 );
            }
            name = name + " (M)";
        }
        
        boolean result = sfeQueryDAO.saveMachineQuery( remoteHost, name, userInfo.getLoginId(), userInfo.getBusinessUnit(), req.getConditions() );
        response.setSuccess( result );
        
        return response;
    }
    
    public SFQueryMachineResponseDTO deleteMachineQuery ( String remoteHost ) {
        
        SFQueryMachineResponseDTO response = new SFQueryMachineResponseDTO();
        
        String busUnit = userInfo.getBusinessUnit();
        
        boolean success = sfeQueryDAO.deleteMachineQuery( remoteHost, busUnit);
        response.setSuccess( success );
        
        return response;
        
    }
    
    public SFQueryGetSavedResponseDTO getSavedQueries ( String remoteHost ) {
        
        SFQueryGetSavedResponseDTO response = new SFQueryGetSavedResponseDTO();
        
        List<QSavedQuery> wolist = queryDAO.getSavedQueries( userInfo.getLoginId(), "SFE_WO", userInfo.getBusinessUnit() );
        List<QSavedQueryDTO> woDtoList = new ArrayList<>();
        for ( QSavedQuery rec : wolist ) {
            QSavedQueryDTO dto = new QSavedQueryDTO();
            BeanUtils.copyProperties( rec, dto );
            woDtoList.add( dto );
        }
        
        List<QSavedQuery> tilist = queryDAO.getSavedQueries( userInfo.getLoginId(), "SFE_TI", userInfo.getBusinessUnit() );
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
