// LINT_TAG 4727BCC56D5FDE0489CAFD4D60416069A6F1969CF714DEB84036CBB197ABFD96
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
        String fullUrl = httpServer + '/' + url + "$format=json";
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(fullUrl, HttpMethod.GET, requestEntity, String.class);
    }

    ResponseEntity<String> post(String url, String requesBody) {
        String fullUrl = httpServer + '/' + url + "$format=json";
        HttpEntity<String> requestEntity = new HttpEntity<>(requesBody, httpHeaders);
        return restTemplate.postForEntity(fullUrl, requestEntity, String.class);
    }

    //add other HTTP methods if needed

}
