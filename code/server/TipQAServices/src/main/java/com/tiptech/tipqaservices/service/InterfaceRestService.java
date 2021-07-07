// LINT_TAG 630D670E965E0DEA8AC804A9BAB1A58B16FC06ABE8BB8C88FF260F37DBA57776
package com.tiptech.tipqaservices.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import javax.ws.rs.core.MediaType;
import java.util.Base64;

public class InterfaceRestService {
    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

    public InterfaceRestService() {
        restTemplate = new RestTemplate();
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept", "*/*");
    }

    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    public void addHeader(String headerName, String headerValue) {
        httpHeaders.add(headerName, headerValue);
    }

    public void removeHeader(String headerName) {
        httpHeaders.remove(headerName);
    }

    public void addBasicAuthentication(String username, String password) {
        this.httpHeaders.remove("Authorization");
        String authString = username + ":" + password;
        String authStringEnc = Base64.getEncoder().encodeToString(authString.getBytes());
        this.httpHeaders.add("Authorization", "Basic " + authStringEnc);
    }

    ResponseEntity<String> get(String url) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(fullUrl, HttpMethod.GET, requestEntity, String.class);
    }

    ResponseEntity<String> post(String url, String requestBody) {
        String fullUrl = httpServer + '/' + url;
        HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, httpHeaders);
        return restTemplate.postForEntity(fullUrl, requestEntity, String.class);
    }

    //add other HTTP methods if needed

}
