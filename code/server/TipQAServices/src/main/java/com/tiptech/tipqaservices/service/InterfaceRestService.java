// LINT_TAG CBC794D45DFF1E60E3F8714F996CBE000AE89B654634E4EB0581D2A4BA5A3A21
package com.tiptech.tipqaservices.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import java.util.Base64;

public class InterfaceRestService {
    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;

    public InterfaceRestService() {
        restTemplate = new RestTemplate();
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", "application/json");
        httpHeaders.add("Accept", "*/*");
    }

    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    public void addBasicAuthentication(String username, String password) {
        this.httpHeaders.remove("Authorization");
        String authString = username + ":" + password;
        String authStringEnc = Base64.getEncoder().encodeToString(authString.getBytes());
        this.httpHeaders.add("Authorization", "Basic " + authStringEnc);
    }

    ResponseEntity<String> get(String url) {
        String URL = httpServer + '/' + url + "$format=json";
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(URL, HttpMethod.GET, requestEntity, String.class);
    }

    //add other HTTP methods if needed

}
