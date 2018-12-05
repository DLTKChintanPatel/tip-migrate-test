/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.IpSetupDAO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSetupListResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service( value = "IpGlobalParamsSetupService" )
@Scope( "singleton" )
public class IpGlobalParamsSetupService {
    
    final static Logger logger = LogManager.getLogger( IpGlobalParamsSetupService.class );
    
    @Autowired
    private IpSetupDAO ipSetupDAO;
    
    public IpSetupListResponseDTO getIpSetupList(BaseRequestDTO request){
        IpSetupListResponseDTO response = new IpSetupListResponseDTO();
        response.setIpSetupList(ipSetupDAO.getIpSetupList(request.getBusinessUnit()));
        return response;
    }
}
