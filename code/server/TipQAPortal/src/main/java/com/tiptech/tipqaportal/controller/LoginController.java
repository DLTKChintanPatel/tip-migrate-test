package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
import java.security.Principal;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class LoginController {

    final static Logger logger = LogManager.getLogger(LoginController.class);
    
    @Autowired
    private UserService userService;

    public LoginController() {
    }
    
    @RequestMapping("/user")
    public Principal user(Principal user) {
        return user;
    }
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "/getUser", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        UserLoginResponseDTO response;
        try {
            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
            response = userService.login(
                    userLoginRequestDTO, true, "", context.getRealPath(""));
          
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception : "+ e.getMessage());
            
        }
        return response;
    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {
            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
            UserLoginResponseDTO resp = userService.login(
                    userLoginRequestDTO, false, "", context.getRealPath(""));
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
            return response;
        }
   }
    
    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO portalLogin(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        try {
            UserChangePasswordResponseDTO resp = userService.changepassword(userChangePasswordRequestDTO, true);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }    
}
