/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsLoginRelationResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsOverviewResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsListResponseDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.removeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import com.tiptech.tipqaservices.service.DMCategoryService;
import com.tiptech.tipqaservices.service.GDepartmentsService;
import static com.tiptech.tipqaweb.controller.DMCategoryController.logger;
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

@RestController(value = "GDepartmentsController")
public class GDepartmentsController {
    
    
    @Autowired
    private GDepartmentsService gDepartmentsService;

    final static Logger logger = LogManager.getLogger(GDepartmentsController.class);


    @RequestMapping(value = "gd/updateGDepartments", method = RequestMethod.PUT)
    public ResultDTO updateGDepartments(@RequestBody GDepartmentsRequestDTO req) {
        ResultDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = gDepartmentsService.updateGDepartments(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getGDepartmentsList", method = RequestMethod.PUT)
    public @ResponseBody GDepartmentsListResponseDTO getGDepartmentsList(){
        GDepartmentsListResponseDTO response = null;
        try {
            response = gDepartmentsService.getGDepartmentsList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GDepartmentsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/deleteGDepartmentsRecord", method = RequestMethod.PUT)
    public @ResponseBody GDepartmentsListResponseDTO deleteGDepartmentsRecord(@RequestBody GDepartmentsRequestDTO request){
        GDepartmentsListResponseDTO response = null;
        try {
            response = gDepartmentsService.deleteGDepartmentsRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GDepartmentsListResponseDTO();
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