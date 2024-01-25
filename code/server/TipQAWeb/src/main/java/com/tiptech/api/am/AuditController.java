package com.tiptech.api.am;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.service.AuditService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "AuditControllerAPI")
public class AuditController {

    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.AuditController.class);

    @Autowired
    private AuditService auditService;

    @RequestMapping(value = "/api/audit/getCommodityList", method = RequestMethod.PUT)
    public @ResponseBody
    GetCommodityCodesResponseDTO getCommodityCodeList(@RequestBody GetCommodityCodesRequestDTO aRequest) {
        GetCommodityCodesResponseDTO response = null;
        try {
            if (aRequest != null) {
                response = auditService.getCommodityCodeList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetCommodityCodesResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }

    @RequestMapping(value = "/api/audit/getPartGroupListForPartGroupToCommonCritRel", method = RequestMethod.PUT)
    public @ResponseBody
    GetPartGroupResponseDTO getPartGroupListForPartGroupToCommonCritRelation(@RequestBody GetPartGroupForAMRequestDTO aRequest) {
        GetPartGroupResponseDTO response = null;
        try {
            if (aRequest != null) {
                response = auditService.getPartGroupForPartGroupToCommonInAudit(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetPartGroupResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }
}
