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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController( value = "SecurityGroupController" )
public class SecurityGroupController {

    final static Logger logger = LogManager.getLogger( SecurityGroupController.class );

    @Autowired
    private SecurityGroupService securityGroupService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping( value = "securityGroup/getItemMasterUiConfig", method = RequestMethod.PUT )
    public @ResponseBody GetItemMasterUiConfigResponseDTO getItemMasterUiConfig(@RequestBody GetItemMasterUiConfigRequestDTO req){
        GetItemMasterUiConfigResponseDTO response = new GetItemMasterUiConfigResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326","MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getItemMasterUiConfig(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.updateItemMasterUiConfig(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecurityGroupQueryResult(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326", "ACfrmGSetup332", "ACtsAcBumInterface487"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveOrUpdateSecurityGroup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = securityGroupService.getAllActiveTypeList(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToApprRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToApprRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecGrpToLoginIdList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToNcTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToNcTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326", "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233","GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToGtTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToGtTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToAmTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToAmTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToCaTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToCaTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToChTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToChTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToDmTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToDmTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToSprTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToSprTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToDispCdRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToDispCdRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = securityGroupService.getSecToApqTypeRelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToRskTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = securityGroupService.saveUpdateSecToRskTypeRel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToCmTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = securityGroupService.saveUpdateSecToCmTypeRel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.getSecToFmeTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = securityGroupService.saveUpdateSecToFmeTypeRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSecGroupMaint326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = securityGroupService.saveUpdateSecToApqTypeRel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new SecGrpToApqTypeRelResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + ex.getMessage());
        }
        return response;
    }
}
