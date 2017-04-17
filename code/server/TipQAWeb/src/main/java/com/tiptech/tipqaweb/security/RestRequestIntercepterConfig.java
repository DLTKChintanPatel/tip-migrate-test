/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import com.tiptech.tipqaweb.controller.Test;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurerAdapter;

/**
 *
 * @author Dhaivat
 */
@Configuration  
@EnableWebMvc
public class RestRequestIntercepterConfig extends WebMvcConfigurerAdapter  {
    public void addInterceptors(InterceptorRegistry registry) {
        
        System.out.println("Hello Hello");
       registry.addInterceptor(new Test()).addPathPatterns("/**"); 
    }
}
