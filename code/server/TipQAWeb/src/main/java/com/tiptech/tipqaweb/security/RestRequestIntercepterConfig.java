// LINT_TAG 71B64FBB5F44159FA4DD09DCF3812BD0CF4839C6D60FC787E3D9EE2FB67D0284
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.config.annotation.ContentNegotiationConfigurer;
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
     /* Time, in seconds, to have the browser cache static resources (one month). */
    private static final int BROWSER_CACHE_CONTROL = 2629746;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        
        registry.addResourceHandler("/views/**")
                .addResourceLocations("/views/")
                .setCacheControl(CacheControl.noCache().mustRevalidate());
  }

    @Override
    public void configureContentNegotiation(ContentNegotiationConfigurer configurer) {
        // In jasper 6.19.x, jasper introduce jackson-dataformat-xml package that is not optional
        // and the mvc by default use xml as content type because of that package.
        // Hence, manually setting default content type as JSON
        configurer.defaultContentType(MediaType.APPLICATION_JSON);
    }
}
