// LINT_TAG DED755D1366FCC67305B8611F659F919AACBB2434EC56693BD41F23AF6CA3C4E
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "LoggedInUsersController")
public class LoggedInUsersController {
    final static Logger logger = LogManager.getLogger(LoggedInUsersController.class);

    @Autowired
    private LoggedInUsersService loggedInUsersService;

    @RequestMapping(value = "/getLoggedInUsersList", method = RequestMethod.PUT)
    public LoggedInUsersResponseDTO getLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request) {
        LoggedInUsersResponseDTO response;
        try {
            response = loggedInUsersService.getLoggedInUsersList(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/deleteLoggedInUsers", method = RequestMethod.PUT)
    public void deleteLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request, HttpServletRequest req) {
        String sessionId = req.getSession().getId();
        try {
            loggedInUsersService.deleteLoggedInUsers(request, sessionId);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
        }
    }

    @RequestMapping(value = "/saveOrUpdateLoggedInUsers", method = RequestMethod.PUT)
    public void saveOrUpdateLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request, HttpServletRequest req) {
        String sessionId = req.getSession().getId();
        try {
            if (request.getApi().toLowerCase().contains("logout")) {
                loggedInUsersService.deleteLoggedInUsers(request, sessionId);
            } else {
                loggedInUsersService.saveOrUpdateLoggedInUsers(request, sessionId, req.getRemoteHost());
            }
        } catch (Throwable e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
    }

    @RequestMapping(value = "/getLoggedInUsersHist", method = RequestMethod.PUT)
    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(@RequestBody LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response;
        try {
            response = loggedInUsersService.getLoggedInUsersHist(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersHistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getModuleLicenseUsageData", method = RequestMethod.PUT)
    public LoggedInUsersResponseDTO getModuleLicenseUsage() {
        LoggedInUsersResponseDTO response;
        try {
            response = loggedInUsersService.getModuleLicenseUsageData();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
