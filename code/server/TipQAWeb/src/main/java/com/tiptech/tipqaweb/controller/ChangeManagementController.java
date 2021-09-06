// LINT_TAG 4BB928C6842602661BB3980721858F80FC0DD71D325ED1ECBA1016B5B140C16E
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementResponseDTO;
import com.tiptech.tipqaservices.dto.CmAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateResponseDTO;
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

    @RequestMapping(value = "/cm/createOrUpdate", method = RequestMethod.PUT)
    public CmCreateOrUpdateResponseDTO createOrUpdate(@RequestBody CmCreateOrUpdateRequestDTO req) {
        CmCreateOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = changeManagementService.createOrUpdate(req);
            }
        } catch (Exception e) {
            response = new CmCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmData", method = RequestMethod.PUT)
    public ChangeManagementResponseDTO getCmData(@RequestBody ChangeManagementRequestDTO request) {
        ChangeManagementResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = changeManagementService.getChangeManagementData(request);
            }
        } catch (Exception e) {
            response = new ChangeManagementResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmAuxiliaryData", method = RequestMethod.PUT)
    public CmAuxiliaryDataResponseDTO getCmAuxiliaryData(@RequestBody BaseRequestDTO request) {
        CmAuxiliaryDataResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = changeManagementService.getCmAuxiliaryData(request);
            }
        } catch (Exception e) {
            response = new CmAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
 }
