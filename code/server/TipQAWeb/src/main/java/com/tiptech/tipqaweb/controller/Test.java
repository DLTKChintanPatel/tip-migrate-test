/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.DeserializationConfig;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.ValidateRequestDTO;
import com.tiptech.tipqaservices.service.ValidateRequestService;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import static java.net.Proxy.Type.HTTP;
import javax.servlet.ServletInputStream;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.web.servlet.handler.HandlerInterceptorAdapter;

/**
 *
 * @author Dhaivat
 */
@Component
public class Test extends HandlerInterceptorAdapter {
    
    @Autowired
    ValidateRequestService validateRequestService;
    
    @Override
    public boolean preHandle(HttpServletRequest request,
            HttpServletResponse response, Object handler) throws IOException, Exception{

        
        StringBuffer jb = new StringBuffer();
        String line = null;
        
            ServletInputStream reader = request.getInputStream();
            BufferedReader read = new BufferedReader(new InputStreamReader(reader, "UTF-8"));
            while ((line = read.readLine()) != null) {
                jb.append(line);
            }
       System.out.println("Interceptorrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr "+ request);
       System.out.println("Interceptorrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr "+ jb.toString());
       boolean isVadid = true;
        if(!jb.toString().isEmpty()){
            
            ValidateRequestDTO req = null;
            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_MISSING_CREATOR_PROPERTIES, false);
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false); 
            req = mapper.readValue(jb.toString(),ValidateRequestDTO.class);
            System.out.println("BU "+ req.getBusinessUnit());
            System.out.println("LoginId "+ req.getLoginId());
            if(req.getBusinessUnit() != null && req.getLoginId() != null){
                isVadid = false;
                try {
                    isVadid = validateRequestService.validateRequest(req);
                    super.preHandle(request, response, handler);
                } catch (Exception e) { /*report an error*/ }
                finally{
                    System.out.println("Interceptorrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr "+ req);
                    System.out.println("IsAccessToBu"+ isVadid);
                }
            }
        }
        return isVadid;
    }
}
