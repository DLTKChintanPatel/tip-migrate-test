//// LINT_TAG 96D71FB26318FBC59D146F243E273F4C4303953148DCD007EA4C720A99AEFF99
//package com.tiptech.tipqaweb.config;
//
//import com.google.api.Http;
//import com.tiptech.tipqadatamodel.util.StringHelper;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletRequest;
//import jakarta.servlet.ServletResponse;
//import org.apache.logging.log4j.LogManager;
//import org.apache.logging.log4j.Logger;
//import org.opensaml.saml2.metadata.provider.MetadataProviderException;
//import org.springframework.security.core.AuthenticationException;
//import org.springframework.security.saml.SAMLEntryPoint;
//import org.springframework.security.saml.context.SAMLMessageContext;
//import org.springframework.security.saml.websso.WebSSOProfileOptions;
//
//import jakarta.servlet.ServletException;
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//import org.springframework.util.Assert;
//
//import java.io.IOException;
//
//public class CustomSamlEntryPoint extends SAMLEntryPoint {
//
//    private final static Logger logger = LogManager.getLogger(CustomSamlEntryPoint.class);
//
//    private String moduleId;
//
//    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authenticationException) throws IOException, ServletException {
//        //read your request parameter
//        logger.info("inside commence");
//        if(!StringHelper.isNullorEmpty(request.getParameter("relayState"))) {
//            setRelayState(request.getParameter("relayState"));
//        } else {
//            setRelayState(request.getParameter("moduleId"));
//        }
//        try {
////            super.commence(request, response, authenticationException);
//        } catch (Exception ex) {
//            logger.error("exception occured on commence: ", ex.getMessage());
//        }
//    }
//
//    public WebSSOProfileOptions getProfileOptions(SAMLMessageContext samlMessageContext, AuthenticationException authenticationException) throws MetadataProviderException {
//        //set the relayState to your SAML message context
//        logger.info("inside entrypoint");
//        samlMessageContext.setRelayState(getRelayState());
//        return super.getProfileOptions(samlMessageContext, authenticationException);
//    }
//
//    private void setRelayState(String relayState) {
//        this.moduleId = relayState;
//    }
//
//    private String getRelayState() {
//        return moduleId;
//    }
//
//    @Override
//    public void afterPropertiesSet()  {
//
//        try {
//            super.afterPropertiesSet();
//        } catch (Exception ex) {
//
//        }
//
//    }
//
//    @Override
//    public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain filterChain) throws IOException, ServletException {
//
//    }
//}
