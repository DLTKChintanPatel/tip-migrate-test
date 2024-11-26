/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import java.io.IOException;
 
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
 
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
/**
 *
 * @author Niraj
 */
public class RestAuthenticationAccessDeniedHandler implements AccessDeniedHandler {
 
    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response,
            AccessDeniedException arg2) throws IOException, ServletException {
        arg2.printStackTrace();
        System.out.println("Access denied" + request.toString() + " " +arg2.getMessage());
        response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "TIPQA Unauthorized");
 
    }
}
