package com.tiptech.tipqaweb.security;

import java.io.IOException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.GenericFilter;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;
import jakarta.servlet.Filter;
import com.tiptech.tipqaweb.security.model.AESUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqaweb.security.model.FilterResponse;
import com.fasterxml.jackson.databind.ObjectWriter;
import org.springframework.http.MediaType;

//Reference link : https://www.baeldung.com/spring-mvc-handlerinterceptor-vs-filter
@Component("RequestFilter")
public class RequestFilter implements Filter {


    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        AESUtil aesUtil = new AESUtil();
        ObjectMapper objectMapper = new ObjectMapper();
        HttpSession currentSession = ((HttpServletRequest) request).getSession();

        String requestURI = ((HttpServletRequest)request).getRequestURI();
        if(!requestURI.contains("/") && !requestURI.contains("/api/") && !requestURI.contains("getCurrentDBDate")){
            MyRequestWrapper myRequestWrapper = new MyRequestWrapper((HttpServletRequest) request);
            MyResponseWrapper myResponseWrapper = new MyResponseWrapper((HttpServletResponse) response);
            chain.doFilter(myRequestWrapper, myResponseWrapper);
           if(currentSession != null ){
                String capturedResponse = myResponseWrapper.getCaptureAsString();
                String responseType = myResponseWrapper.getContentType();
               if ((responseType != null && responseType.equals(MediaType.APPLICATION_JSON_VALUE)) || responseType == null) {
                   ObjectMapper mapper = new ObjectMapper();
                   String encryptedData = "";
                   if (capturedResponse != null && !capturedResponse.isEmpty()) {

                       encryptedData = aesUtil.encrypt((String) currentSession.getAttribute("passphrase"), capturedResponse);
                   }

                   FilterResponse filterResponse = new FilterResponse();
                   filterResponse.setResponse(encryptedData);
                   ObjectWriter writer = mapper.writer().withRootName("Response");
                   String finalResponse = writer.writeValueAsString(filterResponse);
                   response.getOutputStream().write(finalResponse.getBytes());
               }else{
                   response.getOutputStream().write(myResponseWrapper.getCaptureAsBytes());
               }
            }
        }else{
            chain.doFilter(request, response);
        }

    }


}
