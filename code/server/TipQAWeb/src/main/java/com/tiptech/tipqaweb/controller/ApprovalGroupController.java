// LINT_TAG C42A7D81FFD27F4BEBB4F2ACAC937224B6D9F9E0247615FC22E00B8A21530341
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsLoginRelationResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsOverviewResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.ValidatePermissionToDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePermissionToDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.removeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Paul
 */
@RestController(value = "ApprovalGroupController")
public class ApprovalGroupController {

    final static Logger logger = LogManager.getLogger(NonconformanceListController.class);

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @RequestMapping(value = "ac/getApprovalGroupsList", method = RequestMethod.PUT)
    public ApprGroupsListResponseDTO getApprovalGroupsList(@RequestBody ApprGroupsRequestDTO req) {
        ApprGroupsListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.getApprovalGroupsList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/getApprGroupsRelationList", method = RequestMethod.PUT)
    public ApprGroupsLoginRelationResponseDTO getApprovalGroupsToLoginRelList(@RequestBody ApprGroupsRequestDTO req) {
        ApprGroupsLoginRelationResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.getApprovalGroupsToLoginRelList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsLoginRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/updateApprovalGroup", method = RequestMethod.PUT)
    public ResultDTO updateApprovalGroup(@RequestBody ApprGroupsRequestDTO req) {
        ResultDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.updateApprovalGroup(req);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ResultDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/removeApprovalGroupRel", method = RequestMethod.PUT)
    public ResultDTO removeGApprGroupsToLoginRel(@RequestBody removeApprGroupRelRequestDTO req) {
        ResultDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.removeGApprGroupsToLoginRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/updateApprovalGroupRel", method = RequestMethod.PUT)
    public ApprGroupsLoginRelationResponseDTO updateGApprGroupsToLoginRel(@RequestBody ApprGroupsRelUpdateRequestDTO req) {
        ApprGroupsLoginRelationResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.updateGApprGroupsToLoginRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsLoginRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/getApprGrpRelationOverview", method = RequestMethod.PUT)
    public ApprGroupsOverviewResponseDTO getApprGroupsOverview(@RequestBody ApprGroupsRequestDTO req) {
        ApprGroupsOverviewResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = approvalGroupService.getApprGroupsOverview(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsOverviewResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ac/getApprGroupsIds", method = RequestMethod.PUT)
    public ApprGroupsOverviewResponseDTO getApprGroupsIds(@RequestBody ApprGroupsRequestDTO req) {
        ApprGroupsOverviewResponseDTO response = null;
        try {
            if(req != null) {
                response = approvalGroupService.getApprGroupsIds(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsOverviewResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/checkApprForceLoginId", method = RequestMethod.PUT)
    public ApprovalGroupResponseDTO checkApprForceLoginId(@RequestBody ApprovalGroupRequestDTO req) {
        ApprovalGroupResponseDTO response = null;
        try {
            if(req != null) {
                response = approvalGroupService.checkApprForceLoginId(req, false);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApprovalGroupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/validatePermissionToDelete", method = RequestMethod.PUT)
    public ValidatePermissionToDeleteResponseDTO validatePermissionToDelete(@RequestBody ValidatePermissionToDeleteRequestDTO request) {
        ValidatePermissionToDeleteResponseDTO response = new ValidatePermissionToDeleteResponseDTO();
        try {
            if(request.validate()) {
                response = approvalGroupService.getApprovalGroupsForLoginId(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
