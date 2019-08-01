// LINT_TAG 83FFD523DCFC1141E6AEB9985158090D3411428B8343DC4FD3FD778CA89CD72B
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
}
