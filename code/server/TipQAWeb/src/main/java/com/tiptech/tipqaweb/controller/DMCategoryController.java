// LINT_TAG B4DDCA845B87A24CF00BDE382560709BB5620C33C507E60B0109A02A093B76DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMCategoryUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.DmCatToApprovalsRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.DMCategoryService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Ryali
 */
@RestController(value = "DMCategoryController")
public class DMCategoryController {

    final static Logger logger = LogManager.getLogger(DMCategoryController.class);

    @Autowired
    private DMCategoryService dmCategoryService;

    @Autowired
    private HttpSession httpSession;

    //#DM CATEGORY CRUDE
    @RequestMapping(value = "dm/getDMCategoryList", method = RequestMethod.PUT)
    public DMCategoryListResponseDTO getDmCategory(@RequestBody DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649", "DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmCategoryService.getDmCategory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DMCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/deleteOrReactivateDmCategory", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateDmCategory(@RequestBody DmCategoryDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmCategoryService.deleteOrReactivateDmCategory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/updateDMCategory", method = RequestMethod.PUT)
    public DmCategoryUpdateResponseDTO updateDMCategory(@RequestBody DMCategoryUpdateRequestDTO req) {
        DmCategoryUpdateResponseDTO response = new DmCategoryUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmCategoryService.updateDMCategory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    //#END DM CATEGORY CRUDE


    @RequestMapping(value = "dm/getDMCatToApprovalList", method = RequestMethod.PUT)
    public DMCatToApprovalsListResponseDTO getDMCatToApprovalList(@RequestBody DMCategoryRequestDTO req) {
        DMCatToApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmCategoryService.getDMCatToApprovalList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DMCatToApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "dm/updateDMCatToApproval", method = RequestMethod.PUT)
    public DMCatToApprovalsUpdateResponseDTO updateDMCatToApproval(
            @RequestBody DMCatToApprovalsUpdateRequestDTO req) {
        DMCatToApprovalsUpdateResponseDTO response = new DMCatToApprovalsUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmCategoryService.updateDMCatToApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "dm/deleteDMCatToApprovalRecord", method = RequestMethod.PUT)
    public ResultDTO deleteDMCatToApprovalRecord(@RequestBody DmCatToApprovalsRequestDTO request) {
        ResultDTO response = new ResultDTO();
        boolean deleteResponse = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmCategoryCode649"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                deleteResponse = dmCategoryService.deleteDmCatToApproval(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        if (deleteResponse) {
            response.setSuccess(deleteResponse);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }
}
