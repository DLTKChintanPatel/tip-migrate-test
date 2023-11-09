// LINT_TAG 24D2774EDD82F917F1EFE2A202B96A5C60C25C20DE952AE037DDAC4CA32BC38C
package com.tiptech.tipqaservices.util;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.multipart.MultipartResolver;
//import org.springframework.web.multipart.support.StandardServletMultipartResolver;
//import org.springframework.web.multipart.commons.CommonsMultipartResolver;
import org.springframework.web.multipart.support.StandardServletMultipartResolver;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;

@EnableWebMvc
@Configuration(value = "MultipartConfiguration")
public class MultipartConfiguration {
    @Bean(value = "multipartResolver")
    public MultipartResolver multipartResolver(){
        StandardServletMultipartResolver resolver = new StandardServletMultipartResolver();
        return resolver;
    }
}
