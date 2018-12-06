// LINT_TAG 3CCD465048E806031A3A701E4FF1FB2F786F2AB731A184555805B4E865330DFD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.IpSetupDAO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSetupListResponseDTO;
import static java.util.Objects.isNull;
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
        if(!isNull(response.getIpSetupList()) && !response.getIpSetupList().isEmpty()){
            response.getIpSetupList().get(0).setIsActive("T");
        }
        
        return response;
    }
}
