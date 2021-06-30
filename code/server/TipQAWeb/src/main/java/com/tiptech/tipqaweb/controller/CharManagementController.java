// LINT_TAG 737B1559E13598887BF1559279F807749B7B302F0465915BD38E8A48BC0F9323
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.service.CharManagementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CharManagementController")
public class CharManagementController {

    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CharManagementService charManagementService;

    @RequestMapping(value = "/saveUpdateCharManagement", method = RequestMethod.PUT)
    public @ResponseBody
    CharManagementSaveRequestDTO getCaTypeList(@RequestBody CharManagementSaveRequestDTO request) {
        CharManagementSaveRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = charManagementService.saveOrUpdateCharManagement(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CharManagementSaveRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
