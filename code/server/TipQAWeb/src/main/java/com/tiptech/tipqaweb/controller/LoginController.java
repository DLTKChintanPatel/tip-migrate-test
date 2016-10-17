package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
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

    @Autowired
    private ServletContext context;
    
    public LoginController() {
    }

    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            UserLoginResponseDTO resp = userService.login(
                    userLoginRequestDTO, true, request.getRemoteHost(), context.getRealPath(""));
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            
            UserLoginResponseDTO resp = userService.login(
                    userLoginRequestDTO, false, request.getRemoteHost(), context.getRealPath(""));
            return resp;
        } catch (Throwable e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
            return response;
        }
   }
    
    //mob: Added logout to cleanup GAudit
    @RequestMapping(value = "/iframe/logout", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogout(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {
            UserLoginResponseDTO resp = userService.logout(
                    userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""));
            return resp;
        } catch (Throwable e) {
            e.printStackTrace();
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
