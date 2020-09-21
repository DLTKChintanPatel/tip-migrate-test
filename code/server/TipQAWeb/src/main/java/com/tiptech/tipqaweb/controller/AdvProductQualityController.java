// LINT_TAG 496BB7C06E20B43B2745C47706548ADAC301F1DC80A2FBEBACB27D674C097F3D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.service.AdvProductQualityService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;

@RestController(value = "AdvProductQualityController")
public class AdvProductQualityController {

    final static Logger logger = LogManager.getLogger(AdvProductQualityController.class);


    @Autowired
    private AdvProductQualityService advProductQualityService;

    @Autowired
    ServletContext context;

    
    @LoggableList
    @RequestMapping(value = "/apq/queryApqList", method = RequestMethod.PUT)
    public @ResponseBody
    ApqListResponseDTO queryAPQList(@RequestBody QueryRequestDTO req) {
        ApqListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = advProductQualityService.queryApqList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApqListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
 }
