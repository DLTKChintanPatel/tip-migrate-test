// LINT_TAG 9EA30A56D713D5FF8E1B23295CAA240F8D295985CECD0F5CF6CB11240BF352A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApprGrSuppRelAddDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import javax.servlet.http.HttpSession;
import java.util.Map;

/**
 *
 * @author Paul
 */
@RestController(value = "ApprovalGroupController")
public class ApprovalGroupController {

    final static Logger logger = LogManager.getLogger(NonconformanceListController.class);

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    HttpSession httpSession;

    @RequestMapping(value = "ac/getApprovalGroupsList", method = RequestMethod.PUT)
    public ApprGroupsListResponseDTO getApprovalGroupsList(@RequestBody ApprGroupsRequestDTO req) {
        ApprGroupsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "ACfrmGApprGroups330" };
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.getApprovalGroupsList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control String.
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.getApprovalGroupsToLoginRelList(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control String.
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.updateApprovalGroup(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings.
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.removeGApprGroupsToLoginRel(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.updateGApprGroupsToLoginRel(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null && req.validate()) {
                    response = approvalGroupService.getApprGroupsOverview(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null) {
                    response = approvalGroupService.getApprGroupsIds(req);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(req != null) {
                    response = approvalGroupService.checkApprForceLoginId(req, false);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(request.validate()) {
                    response = approvalGroupService.getApprovalGroupsForLoginId(request);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/addOrDeleteApprGrSuppRel", method = RequestMethod.PUT)
    public ApprovalGroupSuppRelResponseDTO addOrDeleteApprGrSuppRel(@RequestBody ApprGrSuppRelAddDeleteRequestDTO request) {
        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(request != null && request.validate()) {
                    response = approvalGroupService.addOrDeleteApprGroupSuppRel(request);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/apprGroupSuppAccessList", method = RequestMethod.PUT)
    public ApprovalGroupSuppRelResponseDTO getApprGroupSuppAccessList(@RequestBody ApprovalGroupSuppRelRequestDTO request) {
        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(request != null && request.validate()) {
                    response = approvalGroupService.getApprGroupSuppAccessList(request);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ac/apprGroupSuppAccessAuditList", method = RequestMethod.PUT)
    public ApprovalGroupSuppRelResponseDTO getApprGroupSuppAccessAuditList(@RequestBody ApprovalGroupSuppRelRequestDTO request) {
        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control Strings
//            String[] menuAccessMapValues = { "" };
//            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if(request != null && request.validate()) {
                    response = approvalGroupService.getApprGroupSuppAccessAuditList(request);
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
