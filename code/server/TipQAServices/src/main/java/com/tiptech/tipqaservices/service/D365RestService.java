// LINT_TAG E292E7C8903D53DE0F713ED1B831377AA6ADB97C793BFB33A0E0186E3A0ECCE4
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.Gson;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import com.tiptech.tipqadatamodel.dao.D365ConnectionProperties;


import javax.ws.rs.core.MediaType;
import java.io.IOException;
import java.net.URI;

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
        D365ConnectionProperties d365Properties;
        d365Properties = g.fromJson(erpProperties, D365ConnectionProperties.class);

        this.httpHeaders.remove("Authorization");
        String tokenRequestUrl = "https://login.microsoftonline.com/"+d365Properties.getTenantId()+"/oauth2/token";
        //get token
        MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
        req_payload.add("tenant_id", d365Properties.getTenantId());
        req_payload.add("client_id", d365Properties.getClientId());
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
            postValue(accessToken);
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

    public void postValue(String token) {
        try {
            String url = "https://deltekdevf966d6a1c7c46b28devaos.axcloud.dynamics.com/api/services/TTCreateQualityOrderServiceGroup/TTCreateQualityOrderService/create";
            String bearerToken = token;

            // Create a RestTemplate instance
            RestTemplate restTemplate = new RestTemplate();

//            // Set up the headers with the Bearer token and Content-Type
//            HttpHeaders headers = new HttpHeaders();
            MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
            req_payload.add("resource", url);
//            headers.set("Authorization", "Bearer " + bearerToken);
//            headers.setContentType(org.springframework.http.MediaType.valueOf(MediaType.APPLICATION_JSON)); // Set Content-Type to JSON
//
//            // Create the request entity with headers and request body
////            String requestBody = "{\"key\": \"value\"}"; // Replace with your JSON payload
//
//            HttpEntity<MultiValueMap<String, Object>> entity = new HttpEntity<>(req_payload, headers);
//
//            // Make the POST request
//            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(token);
            String requestBody = "{\n" +
                    "\t\"_request\" :\n" +
                    "\t{\n" +
                    "\t\t\"Order_Number\": \"00000003\",\n" +
                    "        \"Qty_Accepted\":0,\n" +
                    "        \"Qty_Rejected\":0,\n" +
                    "        \"Qty_Scrap\":0,\n" +
                    "        \"Qty_Mrb\":0,\n" +
                    "        \"Warehouse\":\"11\",\n" +
                    "        \"Item_Number\":\"M0005\",\n" +
                    "        \"Location_Accepted\":\"TestAcc\",\n" +
                    "        \"Location_Rejected\":\"TestRej\",\n" +
                    "        \"Location_Scrap\":\"TestScrap\",\n" +
                    "        \"Location_MRB\":\"TestMRB\",\n" +
                    "        \"Serial_Num\":\"Test123\",\n" +
                    "        \"Lot_Code\":\"140121-000001\",\n" +
                    "        \"Shelf_Expiry\":\"3/25/2025\"\n" +
                    "\t}\n" +
                    "}";
            HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<String> response =  restTemplate.postForEntity(url, requestEntity, String.class);
           // ResponseEntity<String> response=restTemplate.exchange(RequestEntity.get(new URI(url)).headers(headers).build(), String.class);

            // Process the response
            System.out.println("Response Code: " + response.getStatusCodeValue());
            System.out.println("Response Body: " + response.getBody());
//            // Set up the headers with the Bearer token
//            HttpHeaders headers = new HttpHeaders();
//            headers.set("Authorization", "Bearer " + bearerToken);
//            HttpEntity<String> entity = new HttpEntity<>(headers);
//
//            // Make the GET request
//            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
//
//            // Process the response
//            System.out.println("Response Code: " + response.getStatusCodeValue());
//            System.out.println("Response Body: " + response.getBody());
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    public void getValue(String token) {
        try {
            String url = "https://deltekdevf966d6a1c7c46b28devaos.axcloud.dynamics.com/data/TTProjectsEntity?cross-company=true";
            String bearerToken = token;

            // Create a RestTemplate instance
            RestTemplate restTemplate = new RestTemplate();

//            // Set up the headers with the Bearer token and Content-Type
//            HttpHeaders headers = new HttpHeaders();
            MultiValueMap<String, Object> req_payload = new LinkedMultiValueMap<>();
            req_payload.add("resource", url);
//            headers.set("Authorization", "Bearer " + bearerToken);
//            headers.setContentType(org.springframework.http.MediaType.valueOf(MediaType.APPLICATION_JSON)); // Set Content-Type to JSON
//
//            // Create the request entity with headers and request body
////            String requestBody = "{\"key\": \"value\"}"; // Replace with your JSON payload
//
//            HttpEntity<MultiValueMap<String, Object>> entity = new HttpEntity<>(req_payload, headers);
//
//            // Make the POST request
//            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(token);
            ResponseEntity<String> response=restTemplate.exchange(RequestEntity.get(new URI(url)).headers(headers).build(), String.class);

            // Process the response
            System.out.println("Response Code: " + response.getStatusCodeValue());
            System.out.println("Response Body: " + response.getBody());
//            // Set up the headers with the Bearer token
//            HttpHeaders headers = new HttpHeaders();
//            headers.set("Authorization", "Bearer " + bearerToken);
//            HttpEntity<String> entity = new HttpEntity<>(headers);
//
//            // Make the GET request
//            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
//
//            // Process the response
//            System.out.println("Response Code: " + response.getStatusCodeValue());
//            System.out.println("Response Body: " + response.getBody());
        } catch (Exception e) {
            System.out.println(e.getMessage());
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

}
