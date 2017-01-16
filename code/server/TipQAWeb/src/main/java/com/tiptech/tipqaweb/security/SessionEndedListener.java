/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import javax.servlet.ServletContext;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.session.SessionDestroyedEvent;
import org.springframework.stereotype.Component;

@Component(value="SessionEndedListener")
public class SessionEndedListener implements ApplicationListener<SessionDestroyedEvent> {

    final static Logger logger = LogManager.getLogger(SessionEndedListener.class);
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ServletContext context;
    
    @Override
    public void onApplicationEvent(SessionDestroyedEvent event) {
        for (SecurityContext securityContext : event.getSecurityContexts())
        {
            //Authentication authentication = securityContext.getAuthentication();
            //String user = authentication.getPrincipal().toString();
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(userInfo.getLoginId());
            userLoginRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
            try {
                userService.logout(userLoginRequestDTO, userInfo.getRemoteHost(), context.getRealPath(""));
            } catch (Exception e) {
                System.out.println(userLoginRequestDTO.toString());
                logger.error(e.getMessage(), e);
            }
        }
    }
}  
