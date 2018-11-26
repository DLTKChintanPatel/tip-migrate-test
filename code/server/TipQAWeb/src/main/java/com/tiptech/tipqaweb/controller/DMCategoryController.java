// LINT_TAG 25300D219EE0508CBA77EEBB76CDF0D160ED8F7A3BECACE9E0212CA32224F91A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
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

//    @Autowired
//    private ApprovalGroupService approvalGroupService;
    
    @Autowired
    private DMCategoryService dmCategoryService;
    
    

    @RequestMapping(value = "dm/getDMCategory", method = RequestMethod.PUT)
    public DMCategoryListResponseDTO getDmCategory(@RequestBody DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = dmCategoryService.getDmCategory(req);
                //test
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DMCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "dm/getDMCategoryQueryResults", method = RequestMethod.PUT)
    public @ResponseBody DMCategoryListResponseDTO getDMCategoryQueryResults(@RequestBody DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = dmCategoryService.getDmCategory(req);
                //test
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DMCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    

//    @RequestMapping(value = "ac/getApprGroupsRelationList1223", method = RequestMethod.PUT)
//    public ApprGroupsLoginRelationResponseDTO getApprovalGroupsToLoginRelList(@RequestBody ApprGroupsRequestDTO req) {
//        ApprGroupsLoginRelationResponseDTO response = null;
//        try {
//            if(req != null && req.validate()) {
//                response = approvalGroupService.getApprovalGroupsToLoginRelList(req);
//            }
//        } catch (Throwable e) {
//            logger.error(e.getMessage(), e);
//            response = new ApprGroupsLoginRelationResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }

    @RequestMapping(value = "dm/updateDMCategory", method = RequestMethod.PUT)
    public ResultDTO updateDMCategory(@RequestBody DMCategoryRequestDTO req) {
        ResultDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = dmCategoryService.updateDMCategory(req);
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
    public @ResponseBody DMCategoryListResponseDTO getDmCategoryList(){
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
    
    @RequestMapping(value = "dm/deleteDMCategoryRecord", method = RequestMethod.PUT)
    public @ResponseBody DMCategoryListResponseDTO deleteDMCategoryRecord(@RequestBody DMCategoryRequestDTO request){
        DMCategoryListResponseDTO response = null;
        try {
            response = dmCategoryService.deleteDMCategoryRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DMCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

//    @RequestMapping(value = "ac/removeApprovalGroupRel122", method = RequestMethod.PUT)
//    public ResultDTO removeGApprGroupsToLoginRel(@RequestBody removeApprGroupRelRequestDTO req) {
//        ResultDTO response = null;
//        try {
//            if(req != null && req.validate()) {
//                response = approvalGroupService.removeGApprGroupsToLoginRel(req);
//            }
//        } catch (Throwable e) {
//            logger.error(e.getMessage(), e);
//            response = new ResultDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }

//    @RequestMapping(value = "ac/updateApprovalGroupRel2123", method = RequestMethod.PUT)
//    public ApprGroupsLoginRelationResponseDTO updateGApprGroupsToLoginRel(@RequestBody ApprGroupsRelUpdateRequestDTO req) {
//        ApprGroupsLoginRelationResponseDTO response = null;
//        try {
//            if(req != null && req.validate()) {
//                response = approvalGroupService.updateGApprGroupsToLoginRel(req);
//            }
//        } catch (Throwable e) {
//            logger.error(e.getMessage(), e);
//            response = new ApprGroupsLoginRelationResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
    
//    @RequestMapping(value = "ac/getApprGrpRelationOverview244", method = RequestMethod.PUT)
//    public ApprGroupsOverviewResponseDTO getApprGroupsOverview(@RequestBody ApprGroupsRequestDTO req) {
//        ApprGroupsOverviewResponseDTO response = null;
//        try {
//            if(req != null && req.validate()) {
//                response = approvalGroupService.getApprGroupsOverview(req);
//            }
//        } catch (Throwable e) {
//            logger.error(e.getMessage(), e);
//            response = new ApprGroupsOverviewResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
}


