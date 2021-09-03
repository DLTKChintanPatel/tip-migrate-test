// LINT_TAG 4BB928C6842602661BB3980721858F80FC0DD71D325ED1ECBA1016B5B140C16E
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmListResponseDTO;
import com.tiptech.tipqaservices.service.ChangeManagementService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;

@RestController(value = "ChangeManagementController")
public class ChangeManagementController {

    final static Logger logger = LogManager.getLogger(ChangeManagementController.class);

    @Autowired
    private ChangeManagementService changeManagementService;

    @Autowired
    ServletContext context;

    @LoggableList
    @RequestMapping(value = "/cm/queryCmList", method = RequestMethod.PUT)
    public CmListResponseDTO queryCmList(@RequestBody QueryRequestDTO req) {
        CmListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = changeManagementService.queryCmList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new CmListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
 }
