// LINT_TAG 158B976CB8320C540EABBF7EE3F72A495BBA465472D513BF4D766C0FFA10852D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import javax.servlet.ServletContext;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.session.SessionDestroyedEvent;

//Bean declared in root web application context.
public class SessionEndedListener implements ApplicationListener<SessionDestroyedEvent> {

    final static Logger logger = LogManager.getLogger(SessionEndedListener.class);
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private ServletContext context;
    
    @Override
    public void onApplicationEvent(SessionDestroyedEvent event) {
        for (SecurityContext securityContext : event.getSecurityContexts()) {
            Authentication auth = securityContext.getAuthentication();
            Object principalObj = auth.getPrincipal();
            logger.debug("Auth Principal is :"+principalObj);
            if(principalObj != null && principalObj instanceof TipUser) {
                TipUser user = (TipUser) auth.getPrincipal();

                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(user.getUsername());
                userLoginRequestDTO.setBusinessUnit(user.getBusinessUnit());

                try {
                    recordLockingService.unLockRecord(0, null, user.getUsername(), user.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, user.getRemoteHost(), context.getRealPath(""), user.getModuleId(), user.isIsRestrictSupplier());
                } catch (Exception e) {
                    System.out.println(userLoginRequestDTO.toString());
                    logger.error(e.getMessage(), e);
                }
            }
        }
    }
}  
