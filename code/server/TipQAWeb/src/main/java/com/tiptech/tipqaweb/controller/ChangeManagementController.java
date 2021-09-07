// LINT_TAG 3C59FC2DA263B47262198635BEF602FD48F894952474EC1077B5EE439BE78038
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListResponseDTO;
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

    @RequestMapping(value = "/cm/getCmActionHistoryList", method = RequestMethod.PUT)
    public CmActionHistoryListResponseDTO getApqActionHistoryList(@RequestBody CmActionHistoryListRequestDTO request) {
        CmActionHistoryListResponseDTO response = new CmActionHistoryListResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = changeManagementService.getCmActionHistoryList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
 }
