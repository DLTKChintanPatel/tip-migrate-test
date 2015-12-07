package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.UserLoginRequestDTO;
import com.tiptech.tipqaweb.dto.UserLoginResponseDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaweb.service.UserService;
import javax.servlet.http.HttpServletRequest;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class LoginController {

    final static Logger logger = Logger.getLogger(LoginController.class);
    
    @Autowired
    private UserService userService;

    public LoginController() {
    }

    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO) {
        try {
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, true);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage());
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogin(HttpServletRequest httpRequest) {
        try {
            String loginId = (String)httpRequest.getHeader("ge_sub");
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(loginId);
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, false);
        return resp;
        } catch (Exception e) {
            logger.error(e.getMessage());
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO portalLogin(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        try {
            UserChangePasswordResponseDTO resp = userService.changepassword(userChangePasswordRequestDTO, true);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage());
            UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }    
}
