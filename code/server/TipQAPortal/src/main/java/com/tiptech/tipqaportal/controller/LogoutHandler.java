/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaportal.controller;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.SimpleUrlLogoutSuccessHandler;
import org.springframework.stereotype.Component;

/**
 *
 * @author lgh
 */

//TODO: lgh This handles the case of a clean logout, however we should also handle the case of an aborted session, see: ApplicationListener<SessionDestroyedEvent>

@Component(value = "LogoutHandler")
public class LogoutHandler extends SimpleUrlLogoutSuccessHandler {
 
    @Override
    public void onLogoutSuccess(HttpServletRequest request, HttpServletResponse response,
        Authentication authentication) throws IOException, ServletException {
 
        /*
        if (authentication != null) {
            // TODO we can update the G_AUDIT tables
        }
        */
    //    setDefaultTargetUrl("/views/portal/");
        //below does the 'standard' spring logout handling
        super.onLogoutSuccess(request, response, authentication);       
    }
}