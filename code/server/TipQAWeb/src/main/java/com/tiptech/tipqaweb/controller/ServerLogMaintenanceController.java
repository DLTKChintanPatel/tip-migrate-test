// LINT_TAG F13A371AB2EE2F50FE7FD99ED49C3BC43859593475B6CBC850D364F1656FB21F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.ServerLogResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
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
    ServerLogResponseDTO getServerLogs(@RequestBody ServerLogRequestDTO request) {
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
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new ServerLogResponseDTO();
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/deleteServerLogEmailAttachments", method = RequestMethod.PUT)
    BaseDTO deleteServerLogEmailAttachments(@RequestBody AttachmentRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if (request != null) {
                serverLogService.deleteServerLogEmailAttachments(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ServerLogResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
