// LINT_TAG B1DBA50FB22930CD7764CBC01311BC10C6FAD579F575134A93DD19BB1CCEACF1
package com.tiptech.tipqaservices.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;
import sun.misc.BASE64Encoder;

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
        String authStringEnc = new BASE64Encoder().encode(authString.getBytes());
        this.httpHeaders.add("Authorization", "Basic " + authStringEnc);
    }

    ResponseEntity<String> get(String url) {
        String URL = httpServer + '/' + url + "&$expand=etmarc&$format=json";
        HttpEntity<String> requestEntity = new HttpEntity<>("", httpHeaders);
        return restTemplate.exchange(URL, HttpMethod.GET, requestEntity, String.class);
    }

    //add other HTTP methods if needed

}
