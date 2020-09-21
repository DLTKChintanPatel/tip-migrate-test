// LINT_TAG AEE95B5A11CCF53EE19C39BF8F0F6111FB86056997F905F0DBF06E716CFAB495
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.service.ApqTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ApqTypeController")
public class ApqTypeController {

    final static Logger logger = LogManager.getLogger(ApqTypeController.class);

    @Autowired
    private ApqTypeService apqTypeService;

    @RequestMapping(value = "apq/getApqTypeList", method = RequestMethod.PUT)
    public ApqTypeResponseDTO getApqTypeList(@RequestBody BaseRequestDTO request) {
        ApqTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeHistList", method = RequestMethod.PUT)
    public ApqTypeHistListResponseDTO getApqTypeHistList(@RequestBody ApqTypeRequestDTO request) {
        ApqTypeHistListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeHistList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/saveOrUpdateApqType", method = RequestMethod.PUT)
    public ApqTypeSaveOrUpdateResponseDTO saveOrUpdateApqType(@RequestBody ApqTypeSaveOrUpdateRequestDTO request) {
        ApqTypeSaveOrUpdateResponseDTO response = null;
        try {
            response = apqTypeService.saveOrUpdateApqType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
