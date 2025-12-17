// LINT_TAG A722EB0CAD8E1F72122A2FEA7055756B7F655310A7DB66929B232C84C6FD4E63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.NotificationService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpSession;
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
    
    @Autowired
    private NotificationService notificationService;

    @Autowired
    private LoggedInUsersService loggedInUsersService;
    
    @Autowired
    private HttpSession session;
    
    @Override
    public void onApplicationEvent(SessionDestroyedEvent event) {
        for (SecurityContext securityContext : event.getSecurityContexts()) {
            Authentication auth = securityContext.getAuthentication();

            // Prevent null check so we don't throw NullPointerException
            if (auth == null) {
                logger.debug("Authentication is null for session destroy event - skipping cleanup");
                continue;
            }

            Object principalObj = auth.getPrincipal();
            logger.debug("Auth Principal is :"+principalObj);
            if(principalObj != null && principalObj instanceof TipUser) {
                TipUser user = (TipUser) auth.getPrincipal();

                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(user.getUsername());
                userLoginRequestDTO.setBusinessUnit(user.getBusinessUnit());
                
                try {

                    try {
                        boolean timeout = session.getMaxInactiveInterval() > 0 &&
                                (System.currentTimeMillis() - session.getLastAccessedTime()) >= ((long)session.getMaxInactiveInterval() * 1000L);
                        if (timeout) {
                            notificationService.sendNotificationForSessionOut(user.getUsername(), user.getBusinessUnit());
                        }
                    } catch (Exception e) {
//                      When the session is timed out, if we try to access any property of session instance,
//                      then we are getting exception
//                      For this we also sending email in catch block.
                        notificationService.sendNotificationForSessionOut(user.getUsername(), user.getBusinessUnit());
                    }
                    LoggedInUsersRequestDTO deleteLoggedInUsersReq = new LoggedInUsersRequestDTO(user.getUsername(), user.getBusinessUnit());
                    loggedInUsersService.deleteLoggedInUsers(deleteLoggedInUsersReq, user.getSessionId());
                    
                    recordLockingService.unLockRecord(0, null, user.getUsername(), user.getBusinessUnit(), user.getSessionId());
                    userService.logout(userLoginRequestDTO, user.getRemoteHost(), context.getRealPath(""), user.getModuleId(), user.isIsRestrictSupplier(), user.getSessionId());
                } catch (Exception e) {
                    System.out.println(userLoginRequestDTO.toString());
                    logger.error(e.getMessage(), e);
                } catch (Throwable throwable) {
                    throwable.printStackTrace();
                }
            }
        }
    }
}  
