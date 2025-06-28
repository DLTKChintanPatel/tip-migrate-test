// LINT_TAG 670A3052EF0C2F9E7814B6BD6D53EBABF9B06A5CAB224FE4EE2B221A4CECA64D
package com.tiptech.tipqaservices.interfaces;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;

public interface DeltekRestInterface {

    RestTemplate getRestTemplate();

    void setRestTemplate(RestTemplate restTemplate);

    HttpHeaders getHttpHeaders();

    void setHttpHeaders(HttpHeaders httpHeaders);

    String getHttpServer();

    void setHttpServer(String httpServer);

    boolean addAuthentication(String username, String password, String samlTokenRequestProperties) throws IOException;

    ResponseEntity<String> get(String url);

    ResponseEntity<String> post(String url, String requestBody);
}
