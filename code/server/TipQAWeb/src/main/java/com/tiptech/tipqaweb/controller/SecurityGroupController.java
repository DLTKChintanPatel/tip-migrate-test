// LINT_TAG F0760262B7FE0A8ADB7A9782E23E554EFADE558BD8B3CF6544734198D884B9D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelListRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelSaveReqestDTO;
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
    
    @RequestMapping( value = "securityGroup/apprGrpRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToApprRelListResponseDTO getSecGrpToApprRelList(@RequestBody SecGrpToApprRelListRequestDTO req){
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToApprRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToApprRelListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "securityGroup/apprGrpRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToApprRelListResponseDTO getSecGrpToApprRelUpdate(@RequestBody SecGrpToApprRelSaveReqestDTO req){
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToApprRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToApprRelListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "securityGroup/loginId/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToLoginIdListResponseDTO getSecGrpToLoginIdList(@RequestBody SecGrpToLoginIdListRequestDTO req){
        SecGrpToLoginIdListResponseDTO response = new SecGrpToLoginIdListResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecGrpToLoginIdList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToLoginIdListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
}
