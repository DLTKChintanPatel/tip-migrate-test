/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;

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
