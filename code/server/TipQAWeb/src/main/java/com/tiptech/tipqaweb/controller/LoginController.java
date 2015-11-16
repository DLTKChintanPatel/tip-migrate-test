package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.UserLoginRequestDTO;
import com.tiptech.tipqaweb.dto.UserLoginResponseDTO;
import com.tiptech.tipqaweb.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller
public class LoginController {

    @Autowired
    private UserService userService;

    public LoginController() {
    }

    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public @ResponseBody UserLoginResponseDTO itemApproval(@RequestBody UserLoginRequestDTO req) {
        UserLoginResponseDTO resp = userService.login(req.getLoginId(), req.getPassword());
        return resp;
    }
}
