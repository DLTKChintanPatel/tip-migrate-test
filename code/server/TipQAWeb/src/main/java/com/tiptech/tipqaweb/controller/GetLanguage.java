/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import java.util.Locale;

/**
 *
 * @author Dhaivat
 */
@RestController
public class GetLanguage { 
    
    final static Logger logger = LogManager.getLogger(GetLanguage.class);
    Locale currentLocale = Locale.getDefault();
    
    public GetLanguage (){
    }
    
//    @RequestMapping(value = "/iframe/getLang", method = RequestMethod.PUT)
//    public String iframegetLang() {
//        try {  //mob: Added HttpServletRequest to get client ipAddress
//            String test = "asdsdasdasd";
//            return test;
//        } catch (Throwable e) {
//            e.printStackTrace();
//            logger.error(e.getMessage(), e);
//            UserLoginResponseDTO response = new UserLoginResponseDTO();
//            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
//            return "errrorrrrrrr";
//        }
//   }
   // System.out.println(Locale.getLanguage());
}
