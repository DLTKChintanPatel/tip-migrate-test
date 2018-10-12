// LINT_TAG CE0A4CF8A64D9CE9B609ED496E9ED032080A10CBEE20742240996AC63FBFDA26
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import com.tiptech.tipqaservices.service.SecurityGroupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController( value = "SecurityGroupController" )
public class SecurityGroupController {

    final static Logger logger = LogManager.getLogger( SecurityGroupController.class );
    
    @Autowired
    private SecurityGroupService securityGroupService;
    
    @RequestMapping( value = "securityGroup/query", method = RequestMethod.PUT )
    public @ResponseBody SecurityGroupQueryResponseDTO getSecurityGroupListQuery(@RequestBody SecurityGroupFindFormRequestDTO req){
        SecurityGroupQueryResponseDTO response = new SecurityGroupQueryResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecurityGroupQueryResult( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecurityGroupQueryResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "securityGroup/saveOrUpdate", method = RequestMethod.PUT )
    public @ResponseBody SecurityGroupSaveResponseDTO saveOrUpdateSecurityGroup(@RequestBody SecurityGroupSaveRequestDTO req){
        SecurityGroupSaveResponseDTO response = new SecurityGroupSaveResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveOrUpdateSecurityGroup( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecurityGroupSaveResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
}
