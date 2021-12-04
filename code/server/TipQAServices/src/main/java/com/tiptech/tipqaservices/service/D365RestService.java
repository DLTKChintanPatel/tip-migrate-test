// LINT_TAG 6E329A3E980B368DD0D9CF40847CB3F6F29F19CCAE428D37BDAFFA384306381B
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.Gson;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import javax.ws.rs.core.MediaType;
import java.io.IOException;

public class D365RestService {

    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;
    private String error;

    public D365RestService() {
        restTemplate = new RestTemplate();
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept", MediaType.APPLICATION_JSON);
    }

    public RestTemplate getRestTemplate() {
        return this.restTemplate;
    }

    public void setRestTemplate(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public HttpHeaders getHttpHeaders() {
        return null;
    }

    public void setHttpHeaders(HttpHeaders httpHeaders) {
        this.httpHeaders = httpHeaders;
    }

    public String getHttpServer() {
        return this.httpServer;
    }

    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public boolean addAuthentication(String erpProperties, String url) throws IOException {

        Gson g = new Gson();
        D365ConnectionProperties d365Properties = g.fromJson(erpProperties, D365ConnectionProperties.class);

        this.httpHeaders.remove("Authorization");
        String tokenRequestUrl = "https://login.microsoftonline.com/"+d365Properties.getTenantId()+"/oauth2/token";
        //get token
        MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
        req_payload.add("tenant_id", d365Properties.getTenantId());
        //sreq_payload.add("client_id", d365Properties.getClientId());
        req_payload.add("client_secret", d365Properties.getClientSecret());
        req_payload.add("grant_type", "client_credentials");
        req_payload.add("resource", url);
        HttpHeaders httpHeadersForFormPost = new HttpHeaders();
        httpHeadersForFormPost.add("Content-Type", MediaType.MULTIPART_FORM_DATA);
        HttpEntity<MultiValueMap<String, Object>> samlTokenRequest = new HttpEntity<>(req_payload, httpHeadersForFormPost);

        ResponseEntity<String> samlTokenResponseEntity = restTemplate.postForEntity(tokenRequestUrl, samlTokenRequest, String.class);
        //Parse token response
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode response = objectMapper.readTree(samlTokenResponseEntity.getBody());
        if(response.get("error") == null && response.get("access_token") != null) {
            String accessToken = response.get("access_token").asText();
            this.httpHeaders.add("Authorization", "Bearer " + accessToken);
            return true;
        } else if (response.get("error_description") != null) {
            error = response.get("error_description").asText();
            return false;
        } else {
            error = response.toString();
            return false;
        }
    }

    public ResponseEntity<String> get(String url) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(fullUrl, HttpMethod.GET, requestEntity, String.class);
    }

    public ResponseEntity<String> post(String url, String requestBody) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, httpHeaders);
        return restTemplate.postForEntity(fullUrl, requestEntity, String.class);
    }

    private class D365ConnectionProperties {

        private String tenantId;
        private String clientId;
        private String clientSecret;

        public String getTenantId() {
            return tenantId;
        }

        public void setTenantId(String tenantId) {
            this.tenantId = tenantId;
        }

        public String getClientId() {
            return clientId;
        }

        public void setClientId(String clientId) {
            this.clientId = clientId;
        }

        public String getClientSecret() {
            return clientSecret;
        }

        public void setClientSecret(String clientSecret) {
            this.clientSecret = clientSecret;
        }
    }
}
