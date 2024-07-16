/*
 * Copyright 2002-2022 the original author or authors.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

package com.tiptech.tipqaweb.security;

import java.io.IOException;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletRequestWrapper;
import jakarta.servlet.http.HttpServletResponse;

import org.apache.commons.digester.annotations.rules.ObjectCreate;
import org.springframework.core.annotation.Order;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.security.web.util.matcher.OrRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component(value = "SamlExtensionUrlForwardingFilter")
@Order(-101)
public class SamlExtensionUrlForwardingFilter implements Filter {

    // @formatter:off
    private static final Map<String, String> urlMapping = Map.of("/TipQAWeb/saml/SSO", "/login/saml2/sso/{registrationId}",
            "/TipQAWeb/saml/login", "/saml2/authenticate/{registrationId}",
            "/TipQAWeb/saml/logout", "/logout/saml2/slo",
            "/TipQAWeb/saml/SingleLogout", "/logout/saml2/slo",
            "/TipQAWeb/saml/metadata", "/saml2/service-provider-metadata/{registrationId}");
    // @formatter:on

    private static final Map<String, String> urlMapping1 = Map.of("/saml/SSO", "/login/saml2/sso/okta",
            "/saml/login", "/saml2/authenticate/okta",
            "/saml/logout", "/logout/saml2/slo",
            "/saml/SingleLogout", "/logout/saml2/slo",
            "/saml/metadata", "/saml2/service-provider-metadata/okta");

    private final RequestMatcher matcher = createRequestMatcher();

    private RequestMatcher createRequestMatcher() {
        Set<String> urls = urlMapping1.keySet();
        List<RequestMatcher> matchers = new LinkedList<>();
        urls.forEach((url) -> matchers.add(new AntPathRequestMatcher(url)));
        return new OrRequestMatcher(matchers);
    }

//    @Override
//    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
//            throws ServletException, IOException {
//        boolean match = this.matcher.matches(request);
//        if (!match) {
//            filterChain.doFilter(request, response);
//            return;
//        }
//        String forwardUrl = urlMapping.get(request.getRequestURI());
//        RequestDispatcher dispatcher = request.getRequestDispatcher(forwardUrl);
//        dispatcher.forward(request, response);
//    }

//    @Override
//    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
//        final HttpServletRequestWrapper wrapped = new HttpServletRequestWrapper((HttpServletRequest) request) {
//            @Override
//            public StringBuffer getRequestURL() {
//                StringBuffer originalUrl = ((HttpServletRequest) getRequest()).getRequestURL();
////                String forwardUrl = urlMapping.get(originalUrl);
////                if(forwardUrl != null) {
////                    originalUrl = "http://localhost:8080/TipQAWeb" + "/login/saml2/sso";
////                }  else {
////                    originalUrl = "http://localhost:8080/TipQAWeb" + originalUrl;
////                }
//                return new StringBuffer(originalUrl);
//            }
//
//            @Override
//            public String getRequestURI() {
//                String originalUrl = ((HttpServletRequest) getRequest()).getRequestURI();
//                String forwardUrl = urlMapping.get(originalUrl);
////                if(forwardUrl != null) {
////                    return "/login/saml2/sso";
////                } else {
////                    return originalUrl;
////                }
//                return originalUrl;
//            }
//        };
//        chain.doFilter(wrapped, response);
//    }


    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest httpServletRequest = (HttpServletRequest) request;
        if (httpServletRequest.getRequestURI().contains("/saml/SSO") || (httpServletRequest.getRequestURI().contains("/saml/login"))) {
            HttpServletRequest modifiedRequest = new HttpServletRequestWrapper((httpServletRequest)) {
                @Override
                public String getRequestURI() {
                    if((httpServletRequest.getRequestURI().contains("/saml/SSO"))) {
                        return httpServletRequest.getRequestURI().replaceAll("/saml/SSO", "/login/saml2/sso/okta");
                    } else if((httpServletRequest.getRequestURI().contains("/saml/login"))){
                        return httpServletRequest.getRequestURI().replaceAll("/saml/login", "/saml2/authenticate/okta");
                    }
                    return httpServletRequest.getServletPath().replaceAll("/saml", "/saml2");
                }

                @Override
                public String getServletPath() {
                    if((httpServletRequest.getRequestURI().contains("/saml/SSO"))) {
                        return httpServletRequest.getServletPath().replaceAll("/saml/SSO", "/login/saml2/sso/okta");
                    }
                    else if((httpServletRequest.getServletPath().contains("/saml/login"))){
                        return httpServletRequest.getServletPath().replaceAll("/saml/login", "/saml2/authenticate/okta");
                    }

                    return httpServletRequest.getServletPath().replaceAll("/saml", "/saml2");

                }

                @Override
                public StringBuffer getRequestURL() {
                    return httpServletRequest.getRequestURL();
                }
            };
            chain.doFilter(modifiedRequest, response);
        } else {
            chain.doFilter(request, response);
        }
    }



}