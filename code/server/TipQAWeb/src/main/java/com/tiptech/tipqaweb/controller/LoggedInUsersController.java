// LINT_TAG 2A96A87749F601B2E6AEC413D0A4077852EDEDD8A8F800EDADC185F7D6EA62B8
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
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
            response = loggedInUsersService.getLoggedInUsersList();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/deleteLoggedInUsers", method = RequestMethod.PUT)
    public void deleteLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request) {
        try {
            loggedInUsersService.deleteLoggedInUsers(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
        }
    }

    @RequestMapping(value = "/saveOrUpdateLoggedInUsers", method = RequestMethod.PUT)
    public void saveOrUpdateLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request) {
        try {
            if (request.getApi().toLowerCase().contains("logout")) {
                loggedInUsersService.deleteLoggedInUsers(request);
            } else {
                loggedInUsersService.saveOrUpdateLoggedInUsers(request);
            }
        } catch (Throwable e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
    }
}
