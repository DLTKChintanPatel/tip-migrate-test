package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.UserService;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.servlet.ModelAndView;

@RestController
@SessionAttributes
public class LoginController {
    
    UserService userService;
    
    public LoginController() {
        userService = new UserService();
    }

    @RequestMapping(value="/login", method=RequestMethod.GET)
    public @ResponseBody ModelAndView displayLogin(HttpServletResponse res)
    {
        ModelAndView model = new ModelAndView("login");
        
        return model;
    }

    @RequestMapping(value = "/login", method = RequestMethod.POST)
    public @ResponseBody ModelAndView executeLogin(@RequestBody Login login) {
        ModelAndView model = null;
        userService.login(login.username, login.password);
        
        //TODO: BF - this will go to the HomeController if login worked, or back to the LoginController if login failed
        
        return model;
    }
    
    public class Login {
        public String username;
        public String password;
    }
}