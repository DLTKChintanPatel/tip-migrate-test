package com.tip.service;

import com.tip.dto.nls.AiResponse;
import com.tip.exception.AiServiceException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import javax.annotation.PostConstruct;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Service for integrating with Azure OpenAI for natural language processing.
 * Handles authentication, request formatting, response parsing, and error handling.
 */
@Service
@Slf4j
public class AiService {
    
    private final RestTemplate restTemplate;
    private final String apiKey;
    private final String endpoint;
    private final String deploymentName;
    
    // Default settings - these can be overridden by database settings
    private static final int DEFAULT_MAX_TOKENS = 1000;
    private static final double DEFAULT_TEMPERATURE = 0.7;
    private static final double DEFAULT_TOP_P = 0.95;
    private static final int DEFAULT_CONNECT_TIMEOUT = 30000; // 30 seconds
    private static final int DEFAULT_READ_TIMEOUT = 60000;    // 60 seconds
    
    @Autowired
    public AiService(
            @Value("${ai.azure.key:}") String apiKey,
            @Value("${ai.azure.endpoint:}") String endpoint,
            @Value("${ai.azure.deployment:}") String deploymentName) {
        this.apiKey = apiKey;
        this.endpoint = endpoint;
        this.deploymentName = deploymentName;
        this.restTemplate = new RestTemplate();
        
        // Configure RestTemplate with proper timeouts
        configureRestTemplate();
    }
    
    /**
     * Configure RestTemplate with appropriate timeouts and error handling.
     */
    private void configureRestTemplate() {
        HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
        factory.setConnectTimeout(DEFAULT_CONNECT_TIMEOUT);
        factory.setReadTimeout(DEFAULT_READ_TIMEOUT);
        this.restTemplate.setRequestFactory(factory);
        
        log.info("AiService configured with endpoint: {}, deployment: {}", 
                maskEndpoint(endpoint), deploymentName);
    }
    
    /**
     * Validate configuration on startup.
     */
    @PostConstruct
    public void validateConfiguration() {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            log.warn("Azure OpenAI API key is not configured");
        }
        if (endpoint == null || endpoint.trim().isEmpty()) {
            log.warn("Azure OpenAI endpoint is not configured");
        }
        if (deploymentName == null || deploymentName.trim().isEmpty()) {
            log.warn("Azure OpenAI deployment name is not configured");
        }
    }
    
    /**
     * Send a request to Azure OpenAI and get the response.
     * 
     * @param userQuery the user's natural language query
     * @param systemPrompt the system prompt for the AI
     * @return AiResponse containing the AI's response and metadata
     * @throws AiServiceException if the request fails
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        return sendRequest(userQuery, systemPrompt, DEFAULT_MAX_TOKENS, DEFAULT_TEMPERATURE);
    }
    
    /**
     * Send a request to Azure OpenAI with custom parameters.
     * 
     * @param userQuery the user's natural language query
     * @param systemPrompt the system prompt for the AI
     * @param maxTokens maximum tokens for the response
     * @param temperature temperature setting for creativity
     * @return AiResponse containing the AI's response and metadata
     * @throws AiServiceException if the request fails
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt, Integer maxTokens, Double temperature) {
        validateInputs(userQuery, systemPrompt);
        
        try {
            String url = buildRequestUrl();
            HttpHeaders headers = buildHeaders();
            Map<String, Object> requestBody = buildRequestBody(userQuery, systemPrompt, maxTokens, temperature);
            
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            log.debug("Sending request to Azure OpenAI: url={}, deployment={}", 
                     maskEndpoint(url), deploymentName);
            
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, entity, Map.class);
            
            AiResponse aiResponse = parseAiResponse(response.getBody());
            
            log.info("AI request completed successfully - Prompt tokens: {}, Completion tokens: {}, Cost: ${}", 
                    aiResponse.getPromptTokens(), aiResponse.getCompletionTokens(), 
                    String.format("%.6f", aiResponse.getCost()));
            
            return aiResponse;
            
        } catch (HttpClientErrorException e) {
            log.error("Azure OpenAI client error: status={}, body={}", 
                     e.getStatusCode(), e.getResponseBodyAsString());
            throw new AiServiceException(
                "AI service client error: " + e.getMessage(), 
                "CLIENT_ERROR", 
                e.getStatusCode().value(), 
                e);
        } catch (HttpServerErrorException e) {
            log.error("Azure OpenAI server error: status={}, body={}", 
                     e.getStatusCode(), e.getResponseBodyAsString());
            throw new AiServiceException(
                "AI service server error: " + e.getMessage(), 
                "SERVER_ERROR", 
                e.getStatusCode().value(), 
                e);
        } catch (ResourceAccessException e) {
            log.error("Azure OpenAI connection error", e);
            throw new AiServiceException(
                "AI service connection error: " + e.getMessage(), 
                "CONNECTION_ERROR", 
                null, 
                e);
        } catch (Exception e) {
            log.error("Unexpected error calling Azure OpenAI", e);
            throw new AiServiceException(
                "AI service error: " + e.getMessage(), 
                "UNEXPECTED_ERROR", 
                null, 
                e);
        }
    }
    
    /**
     * Validate input parameters.
     */
    private void validateInputs(String userQuery, String systemPrompt) {
        if (userQuery == null || userQuery.trim().isEmpty()) {
            throw new IllegalArgumentException("User query cannot be empty");
        }
        if (systemPrompt == null || systemPrompt.trim().isEmpty()) {
            throw new IllegalArgumentException("System prompt cannot be empty");
        }
        if (userQuery.length() > 4000) {
            throw new IllegalArgumentException("User query too long (max 4000 characters)");
        }
    }
    
    /**
     * Build the request URL for Azure OpenAI.
     */
    private String buildRequestUrl() {
        return String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-05-15", 
                endpoint, deploymentName);
    }
    
    /**
     * Build HTTP headers for the request.
     */
    private HttpHeaders buildHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);
        headers.set("User-Agent", "TIP-NLS-Service/1.0");
        return headers;
    }
    
    /**
     * Build the request body for Azure OpenAI.
     */
    private Map<String, Object> buildRequestBody(String userQuery, String systemPrompt, 
                                                Integer maxTokens, Double temperature) {
        // Build messages array
        List<Map<String, Object>> messages = Arrays.asList(
            Map.of("role", "system", "content", systemPrompt),
            Map.of("role", "user", "content", userQuery)
        );
        
        // Build request body
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("messages", messages);
        requestBody.put("temperature", temperature != null ? temperature : DEFAULT_TEMPERATURE);
        requestBody.put("top_p", DEFAULT_TOP_P);
        requestBody.put("max_tokens", maxTokens != null ? maxTokens : DEFAULT_MAX_TOKENS);
        requestBody.put("frequency_penalty", 0);
        requestBody.put("presence_penalty", 0);
        requestBody.put("stream", false);
        
        return requestBody;
    }
    
    /**
     * Parse the AI response from Azure OpenAI.
     */
    @SuppressWarnings("unchecked")
    private AiResponse parseAiResponse(Map<String, Object> responseBody) {
        try {
            if (responseBody == null) {
                throw new AiServiceException("Empty response from AI service", "EMPTY_RESPONSE");
            }
            
            // Extract choices
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            if (choices == null || choices.isEmpty()) {
                throw new AiServiceException("No choices in AI response", "NO_CHOICES");
            }
            
            Map<String, Object> choice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            if (message == null) {
                throw new AiServiceException("No message in AI response choice", "NO_MESSAGE");
            }
            
            String content = (String) message.get("content");
            if (content == null || content.trim().isEmpty()) {
                throw new AiServiceException("Empty content in AI response", "EMPTY_CONTENT");
            }
            
            // Extract usage information
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = null;
            Integer completionTokens = null;
            
            if (usage != null) {
                promptTokens = (Integer) usage.get("prompt_tokens");
                completionTokens = (Integer) usage.get("completion_tokens");
            }
            
            // Create response object
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content.trim());
            aiResponse.setModelName(deploymentName);
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setCost(aiResponse.calculateCost());
            
            log.debug("AI response parsed successfully: promptTokens={}, completionTokens={}, cost={}", 
                     promptTokens, completionTokens, aiResponse.getCost());
            
            return aiResponse;
            
        } catch (Exception e) {
            log.error("Error parsing AI response: {}", responseBody, e);
            throw new AiServiceException("Failed to parse AI response: " + e.getMessage(), 
                                       "RESPONSE_PARSE_ERROR", null, e);
        }
    }
    
    /**
     * Mask sensitive parts of the endpoint for logging.
     */
    private String maskEndpoint(String endpoint) {
        if (endpoint == null || endpoint.length() < 10) {
            return "***";
        }
        return endpoint.substring(0, 10) + "***";
    }
    
    /**
     * Check if the service is properly configured.
     */
    public boolean isConfigured() {
        return apiKey != null && !apiKey.trim().isEmpty() &&
               endpoint != null && !endpoint.trim().isEmpty() &&
               deploymentName != null && !deploymentName.trim().isEmpty();
    }
    
    /**
     * Get service health status.
     */
    public Map<String, Object> getHealthStatus() {
        Map<String, Object> status = new HashMap<>();
        status.put("configured", isConfigured());
        status.put("endpoint", maskEndpoint(endpoint));
        status.put("deployment", deploymentName);
        return status;
    }
}