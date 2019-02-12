// LINT_TAG 8D4775E0617F8E1306045934B813A91FAB031733137FEF2E70A30DACDAD4B928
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

/**
 *
 * @author Ryali
 */
@RestController(value = "DMCategoryController")
public class DMCategoryController {

    final static Logger logger = LogManager.getLogger(DMCategoryController.class);

    @Autowired
    private DMCategoryService dmCategoryService;

    //#DM CATEGORY CRUDE
    @RequestMapping(value = "dm/getDMCategoryList", method = RequestMethod.PUT)
    public DMCategoryListResponseDTO getDmCategory(@RequestBody DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = dmCategoryService.getDmCategory(req);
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
        try {
            if (req != null && req.validate()) {
                response = dmCategoryService.deleteOrReactivateDmCategory(req);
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
        try {
            if (req != null && req.validate()) {
                response = dmCategoryService.updateDMCategory(req);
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
        try {
            if (req != null && req.validate()) {
                response = dmCategoryService.getDMCatToApprovalList(req);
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
        try {
            if (req != null && req.validate()) {
                response = dmCategoryService.updateDMCatToApprovals(req);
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
        try {
            deleteResponse = dmCategoryService.deleteDmCatToApproval(request);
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
