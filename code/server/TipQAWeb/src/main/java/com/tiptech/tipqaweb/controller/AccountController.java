// LINT_TAG 2F29AC1BC195F255D6AFF33B38A57702E2C0B2B37FF223A9D96050F1487FB339
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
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

}
