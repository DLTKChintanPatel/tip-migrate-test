/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.security.web.savedrequest.HttpSessionRequestCache;
import org.springframework.security.web.savedrequest.RequestCache;
import org.springframework.security.web.savedrequest.SavedRequest;
import org.springframework.util.StringUtils;

/**
 *
 * @author Niraj
 */
public class RestAuthenticationSuccessHandler extends SimpleUrlAuthenticationSuccessHandler{

    private RequestCache requestCache = new HttpSessionRequestCache();
    
    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
                System.out.println("onAuthenticationSuccess");

//        final SavedRequest savedRequest = requestCache.getRequest(request, response);
//        if (savedRequest == null) {
//            clearAuthenticationAttributes(request);
//            return;
//        }
//        final String targetUrlParameter = getTargetUrlParameter();
//        if (isAlwaysUseDefaultTargetUrl() || (targetUrlParameter != null && StringUtils.hasText(request.getParameter(targetUrlParameter)))) {
//            requestCache.removeRequest(request, response);
//            clearAuthenticationAttributes(request);
//            return;
//        }
        response.getWriter().append("Success");
        clearAuthenticationAttributes(request);
    }
    
     public void setRequestCache(final RequestCache requestCache) {
        System.out.println("setRequestCache");

        this.requestCache = requestCache;
    }
}
