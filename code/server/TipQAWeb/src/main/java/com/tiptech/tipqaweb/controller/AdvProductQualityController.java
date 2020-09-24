// LINT_TAG F29BEB49E1AB20E0EB4495EBF036B457B518DF7834A20F045BD24E86488708CD
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AdvProductQualityRequestDTO;
import com.tiptech.tipqaservices.dto.AdvProductQualityResponseDTO;
import com.tiptech.tipqaservices.dto.ApqAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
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
    public ApqListResponseDTO queryAPQList(@RequestBody QueryRequestDTO req) {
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

    @RequestMapping(value = "/apq/createOrUpdate", method = RequestMethod.PUT)
    public ApqCreateOrUpdateResponseDTO createOrUpdate(@RequestBody ApqCreateOrUpdateRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = advProductQualityService.createOrUpdate(req);
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/apq/getApqData", method = RequestMethod.PUT)
    public AdvProductQualityResponseDTO getApqData(@RequestBody AdvProductQualityRequestDTO request) {
        AdvProductQualityResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = advProductQualityService.getAdvProductQualityData(request);
            }
        } catch (Exception e) {
            response = new AdvProductQualityResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/apq/getApqAuxiliaryData", method = RequestMethod.PUT)
    public ApqAuxiliaryDataResponseDTO getApqAuxiliaryData(@RequestBody BaseRequestDTO request) {
        ApqAuxiliaryDataResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = advProductQualityService.getApqAuxiliaryData(request);
            }
        } catch (Exception e) {
            response = new ApqAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqVoidData", method = RequestMethod.PUT)
    public ApqVoidDataResponseDTO getApqVoidData(@RequestBody ApqVoidDataRequestDTO req) {
        ApqVoidDataResponseDTO response = null;
        try {
            if (req != null) {
                response = advProductQualityService.getApqVoidData(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApqVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/voidApqDocument", method = RequestMethod.PUT)
    public @ResponseBody ResultDTO voidApqDocument(@RequestBody ApqVoidRequestDTO req) {
        ResultDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = advProductQualityService.voidApqDocument(req);
            }
        } catch (Exception e) {
            response = new ResultDTO();
            response.setSuccess(false);
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
 }
