// LINT_TAG 6AE082F8F8EB1549444678B66D625242530A0E15CD97F208D6C548C7A29F79C9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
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
import org.springframework.web.bind.annotation.ResponseBody;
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
    
    @Autowired
    private DMCategoryDAO dmCategoryDAO;

    @RequestMapping(value = "dm/getDMCategory", method = RequestMethod.PUT)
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
        response.setMessage("RECORD_RETRIEVE");
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        return response;
    }

    @RequestMapping(value = "dm/getDMCategoryQueryResults", method = RequestMethod.PUT)
    public @ResponseBody
    DMCategoryListResponseDTO getDMCategoryQueryResults(@RequestBody DMCategoryRequestDTO req) {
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

    @RequestMapping(value = "dm/updateDMCategory", method = RequestMethod.PUT)
    public ResultDTO updateDMCategory(@RequestBody DMCategoryRequestDTO req) {
        ResultDTO response = new ResultDTO();
        try {
            if (req != null && req.validate()) {
                if (req.getDmCategoryPk() == 0) {
                    if (dmCategoryDAO.dmCategoryCheck(req.getDmCategory())!=null) {
                            response.setMessage("DUPLICATE");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    }else {
                    response = dmCategoryService.updateDMCategory(req);
                } 
                }else {
                    response = dmCategoryService.updateDMCategory(req);
                } 
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/getDmCategoryList", method = RequestMethod.PUT)
    public @ResponseBody
    DMCategoryListResponseDTO getDmCategoryList() {
        DMCategoryListResponseDTO response = null;
        try {
            response = dmCategoryService.getDmCategoryList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DMCategoryListResponseDTO();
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
        
        if(deleteResponse){
            response.setSuccess(deleteResponse);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        
        return response;
    }
}
