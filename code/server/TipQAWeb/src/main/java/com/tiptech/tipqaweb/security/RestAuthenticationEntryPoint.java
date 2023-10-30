/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@Component(value = "RestAuthenticationEntryPoint")
public class RestAuthenticationEntryPoint implements AuthenticationEntryPoint {
 
    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
        AuthenticationException arg2) throws IOException, ServletException {
        System.out.println("RestAuthenticationEntryPoint");
        if(!request.getMethod().equals("GET") && !request.getMethod().equals("PUT")){
            arg2.printStackTrace();
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "TIPQA Unauthorized");
        }else{
            response.sendRedirect("home.html");
        }
    }
}
