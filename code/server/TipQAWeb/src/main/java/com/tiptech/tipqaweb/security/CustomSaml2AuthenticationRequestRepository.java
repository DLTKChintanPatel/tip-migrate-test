package com.tiptech.tipqaweb.security;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.cache.Cache;
import org.springframework.cache.concurrent.ConcurrentMapCache;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.saml2.provider.service.authentication.AbstractSaml2AuthenticationRequest;
import org.springframework.security.saml2.provider.service.web.Saml2AuthenticationRequestRepository;


public class CustomSaml2AuthenticationRequestRepository implements Saml2AuthenticationRequestRepository<AbstractSaml2AuthenticationRequest> {
    private final Cache cache = new ConcurrentMapCache("authentication-requests");
    private static final String SAML_COOKIE_NAME = "SAMLCOOKIE";

    @Override
    public AbstractSaml2AuthenticationRequest loadAuthenticationRequest(HttpServletRequest request) {
        String sessionId = getValueFromCookie(request);
        return sessionId != null ? this.cache.get(getValueFromCookie(request), AbstractSaml2AuthenticationRequest.class) : null;
    }

    @Override
    public void saveAuthenticationRequest(AbstractSaml2AuthenticationRequest authenticationRequest, HttpServletRequest request, HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from(SAML_COOKIE_NAME, request.getSession().getId())
                .path("/TipQAWeb")
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        this.cache.put(request.getSession().getId(), authenticationRequest);
    }

    @Override
    public AbstractSaml2AuthenticationRequest removeAuthenticationRequest(HttpServletRequest request, HttpServletResponse response) {
        String sessionId = getValueFromCookie(request);
        if(sessionId == null) {
            return null;
        }
        AbstractSaml2AuthenticationRequest authenticationRequest = this.cache.get(sessionId, AbstractSaml2AuthenticationRequest.class);
        if (authenticationRequest == null) {
            return null;
        }
        ResponseCookie cookie = ResponseCookie.from(SAML_COOKIE_NAME, "")
                .path("/TipQAWeb")
                .maxAge(0)
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        this.cache.evict(sessionId);
        return authenticationRequest;
    }

    public String getValueFromCookie(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies() != null ? request.getCookies() : new Cookie[0];
        for(Cookie cookie : cookies) {
            if(cookie.getName().equals(SAML_COOKIE_NAME)) {
                return cookie.getValue();
            }
        }
        return null;
    }
}