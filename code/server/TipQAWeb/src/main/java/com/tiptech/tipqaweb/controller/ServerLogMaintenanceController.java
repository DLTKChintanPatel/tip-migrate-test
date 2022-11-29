// LINT_TAG 758F9162CA16E929CA39D448AB906D59884339E3F5E2745DDEE6E45C7CF7B5CB
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.EmailWithAttachmentSendDTO;
import com.tiptech.tipqaservices.service.AccessControl.ServerLogService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "ServerLogMaintenanceController")
public class ServerLogMaintenanceController {

    final static Logger logger = LogManager.getLogger(LoginController.class);

    @Autowired
    private ServerLogService serverLogService;

    public ServerLogMaintenanceController() {
    }

    @RequestMapping(value = "/getServerLogs", method = RequestMethod.PUT)
    ServerLogResponseDTO viewServerLog(@RequestBody ServerLogRequestDTO request) {
        ServerLogResponseDTO response = null;
        try {
            if (request != null) {
                response = serverLogService.getServerLogForView(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ServerLogResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "/getServerLogsForEmail", method = RequestMethod.PUT)
    AttachmentResponseDTO getServerLogsForEmail(@RequestBody ServerLogRequestDTO request) {
        AttachmentResponseDTO response = null;
        try {
            if (request != null) {
                response = serverLogService.getServerLogsForEmail(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new AttachmentResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sendServerLogEmail", method = RequestMethod.PUT)
    BaseDTO sendServerLogEmail(@RequestBody EmailWithAttachmentSendDTO request) {
        BaseDTO response = null;
        try {
            if (request != null) {
                response = serverLogService.sendServerLogEmail(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ServerLogResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
