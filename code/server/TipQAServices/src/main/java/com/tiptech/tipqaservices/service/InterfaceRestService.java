// LINT_TAG C3ECBB7DDAD70128783094C38DD57B4E4DF2560E667C203322A180669740126
package com.tiptech.tipqaservices.service;

import org.apache.hc.client5.http.classic.HttpClient;
import org.apache.http.impl.client.HttpClientBuilder;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

import jakarta.ws.rs.core.MediaType;
import java.util.Base64;

public class InterfaceRestService {
    private RestTemplate restTemplate;
    private HttpHeaders httpHeaders;
    private String httpServer;
    private final String _SAP_AIR_KEY = "Application-Interface-Key";
    private final String _SAP_AIR_TIPWEB_KEY_VALUE = "5ic1y3am";

    public InterfaceRestService() {
        HttpComponentsClientHttpRequestFactory clientHttpRequestFactory = new HttpComponentsClientHttpRequestFactory(
                (HttpClient) HttpClientBuilder.create().build());
        restTemplate = new RestTemplate(clientHttpRequestFactory);
        httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept", MediaType.APPLICATION_JSON);
        httpHeaders.add("Accept-Encoding", "gzip");
        httpHeaders.add(_SAP_AIR_KEY, _SAP_AIR_TIPWEB_KEY_VALUE);
    }

    public void setHttpServer(String httpServer) {
        this.httpServer = httpServer;
    }

    public void addHeader(String headerKey, String headerValue) {
        httpHeaders.add(headerKey, headerValue);
    }

    public void setHeader(String headerKey, String headerValue) {
        httpHeaders.set(headerKey, headerValue);
    }

    public void removeHeader(String headerKey) {
        httpHeaders.remove(headerKey);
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
