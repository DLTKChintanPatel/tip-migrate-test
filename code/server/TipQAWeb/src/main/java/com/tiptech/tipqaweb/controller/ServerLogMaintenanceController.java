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
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;


@RestController(value = "ServerLogMaintenanceController")
public class ServerLogMaintenanceController {

    final static Logger logger = LogManager.getLogger(LoginController.class);

    @Autowired
    private ServerLogService serverLogService;

    @Autowired
    private HttpSession httpSession;

    public ServerLogMaintenanceController() {
    }

    @RequestMapping(value = "/getServerLogs", method = RequestMethod.PUT)
    public @ResponseBody
    ServerLogResponseDTO getServerLogs(@RequestBody ServerLogRequestDTO request) {
        logger.error("TWJ-10140: Start - getServerLogs");
        ServerLogResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmServerLogMaintenance326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = serverLogService.getServerLogForView(request);
                    logger.error("TWJ-10140: End - getServerLogs");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ServerLogResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "/getServerLogsForEmail", method = RequestMethod.PUT)
    public @ResponseBody
    AttachmentResponseDTO getServerLogsForEmail(@RequestBody ServerLogRequestDTO request) {
        logger.error("TWJ-10140: Start - getServerLogsForEmail");
        AttachmentResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmServerLogMaintenance326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = serverLogService.getServerLogsForEmail(request);
                    logger.error("TWJ-10140: End - getServerLogsForEmail");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new AttachmentResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sendServerLogEmail", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO sendServerLogEmail(@RequestBody EmailWithAttachmentSendDTO request) {
        logger.error("TWJ-10140: Start - sendServerLogEmail");
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmServerLogMaintenance326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = serverLogService.sendServerLogEmail(request);
                    logger.error("TWJ-10140: End - sendServerLogEmail");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new ServerLogResponseDTO();
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/deleteServerLogEmailAttachments", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteServerLogEmailAttachments(@RequestBody AttachmentRequestDTO request) {
        logger.error("TWJ-10140: Start - deleteServerLogEmailAttachments");
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmServerLogMaintenance326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    serverLogService.deleteServerLogEmailAttachments(request);
                    logger.error("TWJ-10140: End - deleteServerLogEmailAttachments");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ServerLogResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
