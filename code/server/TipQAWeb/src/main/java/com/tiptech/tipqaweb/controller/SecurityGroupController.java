// LINT_TAG CE3795783141AFAADFCE569355D510F5B2C2AE996BD7F11906DD31D7D6C21ACD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.GetItemMasterUiConfigRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterUiConfigResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToAmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToAmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToApqTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToApqTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCaTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCaTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToChTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToChTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToFmeTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToFmeTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToRskTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToRskTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToSprTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToSprTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateItemMasterUiConfigRequestDTO;
import com.tiptech.tipqaservices.dto.GetActiveTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ObjectListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpRelListRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToGtTypeRelResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToGtTypeRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelSaveRequestDTO;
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

    @RequestMapping( value = "securityGroup/getItemMasterUiConfig", method = RequestMethod.PUT )
    public @ResponseBody GetItemMasterUiConfigResponseDTO getItemMasterUiConfig(@RequestBody GetItemMasterUiConfigRequestDTO req){
        GetItemMasterUiConfigResponseDTO response = new GetItemMasterUiConfigResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getItemMasterUiConfig( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GetItemMasterUiConfigResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/updateItemMasterUiConfig", method = RequestMethod.PUT )
    public @ResponseBody GetItemMasterUiConfigResponseDTO updateItemMasterUiConfig(@RequestBody UpdateItemMasterUiConfigRequestDTO req){
        GetItemMasterUiConfigResponseDTO response = new GetItemMasterUiConfigResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.updateItemMasterUiConfig( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GetItemMasterUiConfigResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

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

    @RequestMapping( value = "securityGroup/getAllActiveType", method = RequestMethod.PUT )
    public @ResponseBody ObjectListResponseDTO getAllActiveType(@RequestBody GetActiveTypeListRequestDTO req){
        ObjectListResponseDTO response = new ObjectListResponseDTO();
        try {
            response = securityGroupService.getAllActiveTypeList( req );
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ObjectListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/apprGrpRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToApprRelListResponseDTO getSecGrpToApprRelList(@RequestBody SecGrpRelListRequestDTO req){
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
    public @ResponseBody SecGrpToApprRelListResponseDTO getSecGrpToApprRelUpdate(@RequestBody SecGrpToApprRelSaveRequestDTO req){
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

    @RequestMapping( value = "securityGroup/ncTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToNcTypeRelResponseDTO getSecToNcTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToNcTypeRelResponseDTO response = new SecGrpToNcTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToNcTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToNcTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/ncTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToNcTypeRelResponseDTO saveUpdateSecToNcTypeRel(@RequestBody SecGrpToNcTypeRelSaveRequestDTO req){
        SecGrpToNcTypeRelResponseDTO response = new SecGrpToNcTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToNcTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToNcTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/gtTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToGtTypeRelResponseDTO getSecToGtTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToGtTypeRelResponseDTO response = new SecGrpToGtTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToGtTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToGtTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/gtTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToGtTypeRelResponseDTO saveUpdateSecToGtTypeRel(@RequestBody SecGrpToGtTypeRelSaveRequestDTO req){
        SecGrpToGtTypeRelResponseDTO response = new SecGrpToGtTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToGtTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToGtTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/amTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToAmTypeRelResponseDTO getSecToAmTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToAmTypeRelResponseDTO response = new SecGrpToAmTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToAmTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToAmTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/amTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToAmTypeRelResponseDTO saveUpdateSecToAmTypeRel(@RequestBody SecGrpToAmTypeRelSaveRequestDTO req){
        SecGrpToAmTypeRelResponseDTO response = new SecGrpToAmTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToAmTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToAmTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/caTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToCaTypeRelResponseDTO getSecToCaTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToCaTypeRelResponseDTO response = new SecGrpToCaTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToCaTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToCaTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/caTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToCaTypeRelResponseDTO saveUpdateSecToCaTypeRel(@RequestBody SecGrpToCaTypeRelSaveRequestDTO req){
        SecGrpToCaTypeRelResponseDTO response = new SecGrpToCaTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToCaTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToCaTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/chTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToChTypeRelResponseDTO getSecToChTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToChTypeRelResponseDTO response = new SecGrpToChTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToChTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToChTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/chTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToChTypeRelResponseDTO saveUpdateSecToChTypeRel(@RequestBody SecGrpToChTypeRelSaveRequestDTO req){
        SecGrpToChTypeRelResponseDTO response = new SecGrpToChTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToChTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToChTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/dmTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToDmTypeRelResponseDTO getSecToDmTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToDmTypeRelResponseDTO response = new SecGrpToDmTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToDmTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToDmTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/dmTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToDmTypeRelResponseDTO saveUpdateSecToDmTypeRel(@RequestBody SecGrpToDmTypeRelSaveRequestDTO req){
        SecGrpToDmTypeRelResponseDTO response = new SecGrpToDmTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToDmTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToDmTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/sprTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToSprTypeRelResponseDTO getSecToSprTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToSprTypeRelResponseDTO response = new SecGrpToSprTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToSprTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToSprTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/sprTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToSprTypeRelResponseDTO saveUpdateSecToSprTypeRel(@RequestBody SecGrpToSprTypeRelSaveRequestDTO req){
        SecGrpToSprTypeRelResponseDTO response = new SecGrpToSprTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToSprTypeRel( req );
}
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToSprTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/dispCdRel/list", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToDispCdRelResponseDTO getSecToDispCdRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToDispCdRelResponseDTO response = new SecGrpToDispCdRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToDispCdRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToDispCdRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/dispCdRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToDispCdRelResponseDTO saveUpdateSecToDispCdRel(@RequestBody SecGrpToDispCdRelSaveRequestDTO req){
        SecGrpToDispCdRelResponseDTO response = new SecGrpToDispCdRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToDispCdRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToDispCdRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/apqTypeRel/list", method = RequestMethod.PUT)
    public @ResponseBody SecGrpToApqTypeRelResponseDTO getSecToApqTypeRelList(@RequestBody SecGrpRelListRequestDTO request) {
        SecGrpToApqTypeRelResponseDTO response = new SecGrpToApqTypeRelResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = securityGroupService.getSecToApqTypeRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecGrpToApqTypeRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/rskTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody
    SecGrpToRskTypeRelResponseDTO getSecToRskTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToRskTypeRelResponseDTO response = new SecGrpToRskTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToRskTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToRskTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/rskTypeRel/update", method = RequestMethod.PUT)
    public @ResponseBody SecGrpToRskTypeRelResponseDTO saveUpdateSecToRskTypeRel(@RequestBody SecGrpToRskTypeRelSaveRequestDTO request) {
        SecGrpToRskTypeRelResponseDTO response = new SecGrpToRskTypeRelResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = securityGroupService.saveUpdateSecToRskTypeRel(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecGrpToRskTypeRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/cmTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody
    SecGrpToCmTypeRelResponseDTO getSecToCmTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToCmTypeRelResponseDTO response = new SecGrpToCmTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToCmTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToCmTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/cmTypeRel/update", method = RequestMethod.PUT)
    public @ResponseBody SecGrpToCmTypeRelResponseDTO saveUpdateSecToCmTypeRel(@RequestBody SecGrpToCmTypeRelSaveRequestDTO request) {
        SecGrpToCmTypeRelResponseDTO response = new SecGrpToCmTypeRelResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = securityGroupService.saveUpdateSecToCmTypeRel(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecGrpToCmTypeRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/fmeTypeRel/list", method = RequestMethod.PUT )
    public @ResponseBody
    SecGrpToFmeTypeRelResponseDTO getSecToFmeTypeRelList(@RequestBody SecGrpRelListRequestDTO req){
        SecGrpToFmeTypeRelResponseDTO response = new SecGrpToFmeTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.getSecToFmeTypeRelList( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToFmeTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/fmeTypeRel/update", method = RequestMethod.PUT )
    public @ResponseBody SecGrpToFmeTypeRelResponseDTO saveUpdateSecToFmeTypeRel(@RequestBody SecGrpToFmeTypeRelSaveRequestDTO req){
        SecGrpToFmeTypeRelResponseDTO response = new SecGrpToFmeTypeRelResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = securityGroupService.saveUpdateSecToFmeTypeRel( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SecGrpToFmeTypeRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "securityGroup/apqTypeRel/update", method = RequestMethod.PUT)
    public @ResponseBody SecGrpToApqTypeRelResponseDTO saveUpdateSecToCaTypeRel(@RequestBody SecGrpToApqTypeRelSaveRequestDTO request) {
        SecGrpToApqTypeRelResponseDTO response = new SecGrpToApqTypeRelResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = securityGroupService.saveUpdateSecToApqTypeRel(request);
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new SecGrpToApqTypeRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + ex.getMessage());
        }
        return response;
    }
}
