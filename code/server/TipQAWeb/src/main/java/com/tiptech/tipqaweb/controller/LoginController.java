package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.UserLoginRequestDTO;
import com.tiptech.tipqaweb.dto.UserLoginResponseDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaweb.service.UserService;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class LoginController {

    @Autowired
    private UserService userService;

    public LoginController() {
    }

    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO) {
        UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, true);
        return resp;
    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.POST)
    public UserLoginResponseDTO iframeLogin(HttpServletRequest httpRequest) {
        String loginId = (String)httpRequest.getHeader("ge_sub");
        UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
        userLoginRequestDTO.setLoginId(loginId);
        UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, false);
        return resp;
    }
    
    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO portalLogin(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        UserChangePasswordResponseDTO resp = userService.changepassword(userChangePasswordRequestDTO, true);
        return resp;
    }    
}
