package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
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
            if (req != null && req.validate()) {
                response = approvalGroupService.getApprovalGroupsList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApprGroupsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
