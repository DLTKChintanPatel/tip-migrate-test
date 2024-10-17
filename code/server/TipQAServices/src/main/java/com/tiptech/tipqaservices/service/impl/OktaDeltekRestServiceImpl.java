// LINT_TAG BD5C0BC7D22CE725DF7776D7F1E2728287BEA967B7A281EEE402A6394C76CBB8
package com.tiptech.tipqaservices.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.gson.Gson;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.interfaces.DeltekRestInterface;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import jakarta.ws.rs.core.MediaType;
import java.io.IOException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class OktaDeltekRestServiceImpl implements DeltekRestInterface {

    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

    public OktaDeltekRestServiceImpl() {
        restTemplate = new RestTemplate();
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept", MediaType.APPLICATION_JSON);
    }

    @Override
    public RestTemplate getRestTemplate() {
        return this.restTemplate;
    }

    @Override
    public void setRestTemplate(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public HttpHeaders getHttpHeaders() {
        return null;
    }

    @Override
    public void setHttpHeaders(HttpHeaders httpHeaders) {
        this.httpHeaders = httpHeaders;
    }

    @Override
    public String getHttpServer() {
        return this.httpServer;
    }

    @Override
    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    @Override
    public boolean addAuthentication(String username, String password, String samlTokenRequestProperties) throws IOException {

        Gson g = new Gson();
        OktaConnectionProperties oktaProperties = g.fromJson(samlTokenRequestProperties, OktaConnectionProperties.class);

        this.httpHeaders.remove("Authorization");

        //Get session token
        ObjectMapper objectMapper = new ObjectMapper();
        ObjectNode authRequestJson = objectMapper.createObjectNode();
        ObjectNode authRequestConfigJson = objectMapper.createObjectNode();
        authRequestConfigJson.put("multiOptionalFactorEnroll", false);
        authRequestConfigJson.put("warnBeforePasswordExpired", false);
        authRequestJson.put("username", username);
        authRequestJson.put("password", password);
        authRequestJson.set("options", authRequestConfigJson);
        ResponseEntity<String> authResponse = restTemplate.postForEntity(oktaProperties.getSessionTokenRequestUrl(), authRequestJson, String.class);

        JsonNode response = objectMapper.readTree(authResponse.getBody());
        if(response.get("status") != null && "SUCCESS".equals(response.get("status").asText()) && response.get("sessionToken") != null) {
            String sessionToken = response.get("sessionToken").asText();
            //get SAML token
            MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
            req_payload.add("token", sessionToken);
            req_payload.add("checkAccountSetupComplete", false);
            req_payload.add("repost", true);
            req_payload.add("redirectUrl", oktaProperties.getRedirectUrl());
            HttpHeaders httpHeadersForFormPost = new HttpHeaders();
            httpHeadersForFormPost.add("Content-Type", MediaType.MULTIPART_FORM_DATA);
            HttpEntity<MultiValueMap<String, Object>> samlTokenRequest = new HttpEntity<>(req_payload, httpHeadersForFormPost);

            ResponseEntity<String> samlTokenResponseEntity = restTemplate.postForEntity(oktaProperties.getSamlTokenRequestUrl(), samlTokenRequest, String.class);
            String samlTokenResponse = samlTokenResponseEntity.getBody();
            Pattern pattern = Pattern.compile("<input name=\"SAMLResponse\"[^>]*\\svalue=['\"](.*)[\"']");

            Matcher matcher = pattern.matcher(samlTokenResponse);
            if (matcher.find()) {
                String samlToken = matcher.group(1);
                if(samlToken == null || StringHelper.isNullorEmpty(samlToken)) {
                    return false;
                } else {
                    samlToken = samlToken.replace("&#x2b;", "+");
                    samlToken = samlToken.replace("&#x2f;", "/");
                    samlToken = samlToken.replace("&#x3d;", "=");
                    this.httpHeaders.add("Authorization", "Bearer " + samlToken);
                }
                return true;
            } else {
                return false;
            }
        }

        return false;
    }

    @Override
    public ResponseEntity<String> get(String url) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(fullUrl, HttpMethod.GET, requestEntity, String.class);
    }

    @Override
    public ResponseEntity<String> post(String url, String requestBody) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, httpHeaders);
        return restTemplate.postForEntity(fullUrl, requestEntity, String.class);
    }


    private class OktaConnectionProperties {

        private String authorizationType;
        private String sessionTokenRequestUrl;
        private String samlTokenRequestUrl;
        private String redirectUrl;

        public String getAuthorizationType() {
            return authorizationType;
        }

        public void setAuthorizationType(String authorizationType) {
            this.authorizationType = authorizationType;
        }

        public String getSessionTokenRequestUrl() {
            return sessionTokenRequestUrl;
        }

        public void setSessionTokenRequestUrl(String sessionTokenRequestUrl) {
            this.sessionTokenRequestUrl = sessionTokenRequestUrl;
        }

        public String getSamlTokenRequestUrl() {
            return samlTokenRequestUrl;
        }

        public void setSamlTokenRequestUrl(String samlTokenRequestUrl) {
            this.samlTokenRequestUrl = samlTokenRequestUrl;
        }

        public String getRedirectUrl() {
            return redirectUrl;
        }

        public void setRedirectUrl(String redirectUrl) {
            this.redirectUrl = redirectUrl;
        }
    }
}
