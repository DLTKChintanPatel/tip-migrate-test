// LINT_TAG BB7DA6829075E335161B91FC6199522D40E3EE9815974FD0B91D57830EA5ECF9
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import jakarta.ws.rs.core.MediaType;
import java.io.IOException;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class DeltekInterfaceRestService {

    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

    public DeltekInterfaceRestService() {
        restTemplate = new RestTemplate();
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept", MediaType.APPLICATION_JSON);
    }

    public RestTemplate getRestTemplate() {
        return restTemplate;
    }

    public void setRestTemplate(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public HttpHeaders getHttpHeaders() {
        return httpHeaders;
    }

    public void setHttpHeaders(HttpHeaders httpHeaders) {
        this.httpHeaders = httpHeaders;
    }

    public String getHttpServer() {
        return httpServer;
    }

    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    public boolean addAuthentication(String authorizationType, String sessionTokenRequestUrl, String username, String password, String samlTokenRequestUrl, String redirectUrl) throws IOException {
        this.httpHeaders.remove("Authorization");

        if("bearerSamlToken".equals(authorizationType)) {
            //Get session token
            ObjectMapper objectMapper = new ObjectMapper();
            ObjectNode authRequestJson = objectMapper.createObjectNode();
            ObjectNode authRequestConfigJson = objectMapper.createObjectNode();
            authRequestConfigJson.put("multiOptionalFactorEnroll", false);
            authRequestConfigJson.put("warnBeforePasswordExpired", false);
            authRequestJson.put("username", username);
            authRequestJson.put("password", password);
            authRequestJson.set("options", authRequestConfigJson);
            ResponseEntity<String> authResponse = restTemplate.postForEntity(sessionTokenRequestUrl, authRequestJson, String.class);

            JsonNode response = objectMapper.readTree(authResponse.getBody());
            if(response.get("status") != null && "SUCCESS".equals(response.get("status").asText()) && response.get("sessionToken") != null) {
                String sessionToken = response.get("sessionToken").asText();
                //get SAML token
                MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
                req_payload.add("token", sessionToken);
                req_payload.add("checkAccountSetupComplete", false);
                req_payload.add("repost", true);
                req_payload.add("redirectUrl", redirectUrl);
                HttpHeaders httpHeadersForFormPost = new HttpHeaders();
                httpHeadersForFormPost.add("Content-Type", MediaType.MULTIPART_FORM_DATA);
                HttpEntity<MultiValueMap<String, Object>> samlTokenRequest = new HttpEntity<>(req_payload, httpHeadersForFormPost);

                ResponseEntity<String> samlTokenResponseEntity = restTemplate.postForEntity(samlTokenRequestUrl, samlTokenRequest, String.class);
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
        } else {
            String authString = username + ":" + password;
            String authStringEnc = Base64.getEncoder().encodeToString(authString.getBytes());
            this.httpHeaders.add("Authorization", "Basic " + authStringEnc);
            return true;
        }

        return false;
    }

    ResponseEntity<String> get(String url) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(fullUrl, HttpMethod.GET, requestEntity, String.class);
    }

    ResponseEntity<String> post(String url, String requestBody) {
        String fullUrl = httpServer + ( StringHelper.isNullorEmpty(url) ? "" :  '/' + url);
        HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, httpHeaders);
        return restTemplate.postForEntity(fullUrl, requestEntity, String.class);
    }
}
