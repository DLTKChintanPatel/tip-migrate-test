// LINT_TAG 43EE61ED1F49ABBABA1D573627391B1879CDA883336643C061EA93B30EA8E282
package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.interfaces.DeltekRestInterface;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import jakarta.ws.rs.core.MediaType;
import java.io.IOException;

public class AzureDeltekRestServiceImpl implements DeltekRestInterface {

    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

    public AzureDeltekRestServiceImpl() {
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
        //TODO- need to implement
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

}
