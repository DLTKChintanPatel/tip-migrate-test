// LINT_TAG D9A328B451DBD3D3B1E7F6A1317C7660D12AAFE81EC6CAE3400FCFCC71ADDD41
package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.interfaces.DeltekRestInterface;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.Base64;

public class BasicAuthDeltekRestServiceImpl implements DeltekRestInterface {
    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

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
        this.httpHeaders.remove("Authorization");
        String authString = username + ":" + password;
        String authStringEnc = Base64.getEncoder().encodeToString(authString.getBytes());
        this.httpHeaders.add("Authorization", "Basic " + authStringEnc);
        return true;
    }

    @Override
    public ResponseEntity<String> get(String url) {
        return null;
    }

    @Override
    public ResponseEntity<String> post(String url, String requestBody) {
        return null;
    }

}
