package com.tiptech.api.inprocessinspection;

import com.tiptech.tipqadatamodel.dto.QueryIpCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FindFormIpCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesResponseDTO;
import com.tiptech.tipqaservices.service.LookupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

public class LookupController {
    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.LookupController.class);

    @Autowired
    private LookupService lookupService;

    @RequestMapping(value = "/api/find/queryIpCommonCriteriaList", method = RequestMethod.PUT)
    public FindFormIpCommonCriteriaResponseDTO getIpCommonCriteriaList(@RequestBody QueryIpCommonCriteriaRequestDTO req) {
        FindFormIpCommonCriteriaResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = lookupService.queryIpCommonCriteriaList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormIpCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/find/getProcessCodeListPerModule", method = RequestMethod.PUT)
    public @ResponseBody
    GetProcessCodesResponseDTO getProcessCodeListForProcessToCommonCritRelation(@RequestBody GetProcessCodesRequestDTO aRequest) {
        GetProcessCodesResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = lookupService.getProcessCodesBasedOnModule(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetProcessCodesResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }


}
