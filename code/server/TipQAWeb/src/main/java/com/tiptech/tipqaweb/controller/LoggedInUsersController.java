// LINT_TAG 441D34F8866702C0F3EDADD51FDF934B0717AD1CAB38F815DE08572727168AFB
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
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
