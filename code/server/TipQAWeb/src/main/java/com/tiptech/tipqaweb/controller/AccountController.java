// LINT_TAG 949D1558A746A7BBFD2FE5876AEC76EE9DBE40069FEDEF908D2ED9CFB4019858
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.service.AccessControlService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "AccountController")
public class AccountController {

    final static Logger logger = LogManager.getLogger(AccountController.class);

    @Autowired
    AccessControlService accessControlService;

    @RequestMapping(value = "/getloginidqueryresult", method = RequestMethod.PUT)
    LoginIdQueryResponseDTO getLoginIdQueryResult(@RequestBody LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdQueryResult(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccess", method = RequestMethod.PUT)
    LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(@RequestBody LoginIdSupplierAccessRequestDTO request) {
        LoginIdSupplierAccessResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveOrUpdateLoginIdSupplierAccess", method = RequestMethod.PUT)
    SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess
            (@RequestBody SaveOrUpdateLoginIdSupplierAccessRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;
        try {
            response = accessControlService.saveOrUpdateLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/deleteLoginIdSupplierAccess", method = RequestMethod.PUT)
    DeleteLoginIdSupplierAccessResponseDTO deleteLoginIdSupplierAccess
            (@RequestBody DeleteLoginIdSupplierAccessRequestDTO request) {
        DeleteLoginIdSupplierAccessResponseDTO response = null;
        try {
            accessControlService.deleteLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeleteLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAuditTrail", method = RequestMethod.PUT)
    LoginIdSupplierAccessHistoryResponseDTO getLoginIdSupplierAccessAuditTrail
            (@RequestBody LoginIdSupplierAccessHistoryRequestDTO request) {
        LoginIdSupplierAccessHistoryResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccessHistory(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAllBusinessUnits", method = RequestMethod.PUT)
    LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (@RequestBody LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) {
        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccessAllBusinessUnits(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/setDefaultLoginIdSupplierAccess", method = RequestMethod.PUT)
    BaseDTO setDefaultLoginIdSupplierAccess
            (@RequestBody SetDefaultLoginIdSupplierAccessRequestDTO request) {
        BaseDTO response = null;
        try {
            accessControlService.setDefaultLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

}
