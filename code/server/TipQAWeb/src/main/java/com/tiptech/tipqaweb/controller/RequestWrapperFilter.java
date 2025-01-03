/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.FilterConfig;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;

/**
 *
 * @author Dhaivat
 */
public class RequestWrapperFilter implements Filter{
    public void init(FilterConfig config)
            throws ServletException {
        // nothing goes here
    }

    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws java.io.IOException, ServletException {
        MultipleReadHttpRequest requestWrapper = new MultipleReadHttpRequest((HttpServletRequest) request);
        // Pass request back down the filter chain
        chain.doFilter(requestWrapper, response);
    }

    public void destroy() {
        /* Called before the Filter instance is removed
         from service by the web container*/
    }
}
