package com.tiptech.tipqaweb.security;

import com.tiptech.tipqadatamodel.util.StringHelper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.cache.Cache;
import org.springframework.cache.concurrent.ConcurrentMapCache;
import org.springframework.security.saml2.core.Saml2ParameterNames;
import org.springframework.security.saml2.provider.service.authentication.AbstractSaml2AuthenticationRequest;
import org.springframework.security.saml2.provider.service.web.Saml2AuthenticationRequestRepository;

public class CustomSaml2AuthenticationRequestRepository implements Saml2AuthenticationRequestRepository<AbstractSaml2AuthenticationRequest> {
    private static final String DEFAULT_SAML2_AUTHN_REQUEST_ATTR_NAME = CustomSaml2AuthenticationRequestRepository.class.getName().concat(".SAML2_AUTHN_REQUEST");
    private String saml2AuthnRequestAttributeName;

    private final Cache cache = new ConcurrentMapCache("authentication-requests");


    public CustomSaml2AuthenticationRequestRepository() {
        this.saml2AuthnRequestAttributeName = DEFAULT_SAML2_AUTHN_REQUEST_ATTR_NAME;
    }

    @Override
    public AbstractSaml2AuthenticationRequest loadAuthenticationRequest(HttpServletRequest request) {
        HttpSession httpSession = request.getSession(false);
        return httpSession == null ? null : (AbstractSaml2AuthenticationRequest)httpSession.getAttribute(this.saml2AuthnRequestAttributeName);
//        String relayState = request.getParameter("relayState");
//        return this.cache.get(relayState, AbstractSaml2AuthenticationRequest.class);
    }

    @Override
    public void saveAuthenticationRequest(AbstractSaml2AuthenticationRequest authenticationRequest, HttpServletRequest request, HttpServletResponse response) {
        if (authenticationRequest == null) {
            this.removeAuthenticationRequest(request, response);
        } else {
            HttpSession httpSession = request.getSession();
            httpSession.setAttribute(this.saml2AuthnRequestAttributeName, authenticationRequest);
            if(!StringHelper.isNullorEmpty(authenticationRequest.getRelayState())) {
                httpSession.setAttribute("relayState", authenticationRequest.getRelayState());
            }
        }

//        String relayState = request.getRequestId();
//        this.cache.put(relayState, authenticationRequest);
    }

    @Override
    public AbstractSaml2AuthenticationRequest removeAuthenticationRequest(HttpServletRequest request, HttpServletResponse response) {
        AbstractSaml2AuthenticationRequest authenticationRequest = this.loadAuthenticationRequest(request);
        if (authenticationRequest == null) {
            return null;
        } else {
            HttpSession httpSession = request.getSession();
            httpSession.removeAttribute(this.saml2AuthnRequestAttributeName);
            httpSession.removeAttribute("relayState");
            return authenticationRequest;
        }

//        String relayState = request.getParameter("relayState");
//        AbstractSaml2AuthenticationRequest authenticationRequest = this.cache.get(relayState, AbstractSaml2AuthenticationRequest.class);
//        if (authenticationRequest == null) {
//            return null;
//        }
//        this.cache.evict(relayState);
//        return authenticationRequest;

    }
}
