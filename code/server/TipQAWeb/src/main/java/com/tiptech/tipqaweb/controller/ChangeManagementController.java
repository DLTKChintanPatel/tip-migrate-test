// LINT_TAG FDB58F6C9EF2F7E4C669D1B803198BAA65301035AD9D8A8D9E7C5183CCF8511A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.ApqAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementResponseDTO;
import com.tiptech.tipqaservices.dto.CmAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.service.ChangeManagementService;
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
