// LINT_TAG A9DEDCC2C2263EDE95A3C63649326AA084C89CC38183AC64B22C5B5DE469AAB4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 *
 * @author Dhaivat
 */
@Configuration(value = "RestRequestIntercepterConfig")  
@EnableWebMvc
public class RestRequestIntercepterConfig implements WebMvcConfigurer  {
    /*public void addInterceptors(InterceptorRegistry registry) {
        
    }*/
     /* Time, in seconds, to have the browser cache static resources (one week). */
    private static final int BROWSER_CACHE_CONTROL = 604800;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry
                .addResourceHandler("/views/**")
                .addResourceLocations("/views/")
                .setCachePeriod(BROWSER_CACHE_CONTROL);
  }
}
