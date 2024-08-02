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

import com.tiptech.tipqadatamodel.util.PropertyUtil;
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
public class SamlExtensionUrlForwardingFilter implements Filter {

    private String registrationId = PropertyUtil.getSystemPropertiesValue("saml.registration.id");

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest httpServletRequest = (HttpServletRequest) request;
        if (httpServletRequest.getRequestURI().contains("/saml/SSO") || (httpServletRequest.getRequestURI().contains("/saml/login"))
        || httpServletRequest.getRequestURI().contains("/saml/metadata") || httpServletRequest.getRequestURI().contains("/saml/logout") || httpServletRequest.getRequestURI().contains("/saml/SingleLogout") ) {
            HttpServletRequest modifiedRequest = new HttpServletRequestWrapper((httpServletRequest)) {
                @Override
                public String getRequestURI() {
                    return httpServletRequest.getRequestURI();
                }

                @Override
                public String getServletPath() {

                    if((httpServletRequest.getRequestURI().contains("/saml/SSO"))) {
                        return httpServletRequest.getServletPath().replaceAll("/saml/SSO", "/login/saml2/sso/" + registrationId);
                    } else if((httpServletRequest.getServletPath().contains("/saml/login"))){
                        return httpServletRequest.getServletPath().replaceAll("/saml/login", "/saml2/authenticate/" + registrationId);
                    } else if((httpServletRequest.getServletPath().contains("/saml/metadata"))){
                        return httpServletRequest.getServletPath().replaceAll("/saml/metadata", "/saml2/service-provider-metadata/" + registrationId);
                    }
                    return httpServletRequest.getServletPath().replaceAll("/saml/logout", "/logout");
                }

                @Override
                public StringBuffer getRequestURL() {
                    return httpServletRequest.getRequestURL();
                }

                @Override
                public String getMethod() {
                    if((httpServletRequest.getRequestURI().contains("/saml/logout")) || (httpServletRequest.getRequestURI().contains("/logout/saml2/slo"))){
                        return "POST";
                    }
                    return httpServletRequest.getMethod();
                }
            };

            chain.doFilter(modifiedRequest, response);
        } else {
            chain.doFilter(request, response);
        }
    }
}