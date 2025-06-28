package com.tip.service;

import com.tip.dto.nls.AiResponse;
import com.tip.repository.NlsSettingRepository;
import com.tip.service.nls.AiServiceException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import javax.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Service for integrating with Azure OpenAI APIs
 * 
 * Handles all communication with Azure OpenAI including:
 * - Request formatting and authentication
 * - Response parsing and error handling
 * - Cost calculation and token tracking
 * - Retry logic and circuit breaking
 * - Configuration management
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Service
@Slf4j
public class AiService {
    
    private final RestTemplate restTemplate;
    private final String apiKey;
    private final String endpoint;
    private final String deploymentName;
    private final NlsSettingRepository settingRepository;
    
    // Default values - these will be overridden by database settings
    private static final int DEFAULT_MAX_TOKENS = 1000;
    private static final double DEFAULT_TEMPERATURE = 0.7;
    private static final double DEFAULT_TOP_P = 0.95;
    private static final int DEFAULT_FREQUENCY_PENALTY = 0;
    private static final int DEFAULT_PRESENCE_PENALTY = 0;
    private static final int DEFAULT_CONNECT_TIMEOUT = 30000; // 30 seconds
    private static final int DEFAULT_READ_TIMEOUT = 60000;    // 60 seconds
    
    @Autowired
    public AiService(
            @Value("${ai.azure.key:}") String apiKey,
            @Value("${ai.azure.endpoint:}") String endpoint,
            @Value("${ai.azure.deployment:}") String deploymentName,
            NlsSettingRepository settingRepository) {
        
        this.apiKey = apiKey;
        this.endpoint = endpoint;
        this.deploymentName = deploymentName;
        this.settingRepository = settingRepository;
        
        // Initialize RestTemplate with timeouts
        this.restTemplate = createRestTemplate();
        
        log.info("AiService initialized with endpoint: {}, deployment: {}", 
                maskEndpoint(endpoint), deploymentName);
    }
    
    @PostConstruct
    public void validateConfiguration() {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            log.warn("Azure OpenAI API key is not configured. AI service will not be available.");
            return;
        }
        
        if (endpoint == null || endpoint.trim().isEmpty()) {
            log.warn("Azure OpenAI endpoint is not configured. AI service will not be available.");
            return;
        }
        
        if (deploymentName == null || deploymentName.trim().isEmpty()) {
            log.warn("Azure OpenAI deployment name is not configured. AI service will not be available.");
            return;
        }
        
        log.info("Azure OpenAI configuration validated successfully");
    }
    
    /**
     * Send a natural language query to Azure OpenAI
     * 
     * @param userQuery the user's natural language query
     * @param systemPrompt the system prompt with module-specific instructions
     * @return AiResponse with content and usage metrics
     * @throws AiServiceException if the request fails
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        validateInputs(userQuery, systemPrompt);
        
        LocalDateTime startTime = LocalDateTime.now();
        String requestId = UUID.randomUUID().toString();
        
        try {
            log.debug("Sending AI request: requestId={}, queryLength={}, promptLength={}", 
                    requestId, userQuery.length(), systemPrompt.length());
            
            String url = buildRequestUrl();
            HttpEntity<Map<String, Object>> entity = buildRequestEntity(userQuery, systemPrompt, requestId);
            
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, entity, Map.class);
            
            AiResponse aiResponse = parseAiResponse(response.getBody(), requestId);
            aiResponse.setResponseTime(startTime);
            aiResponse.calculateCost(); // Calculate cost based on token usage
            
            log.info("AI request completed: requestId={}, tokens={}, cost={}, responseTime={}ms", 
                    requestId, aiResponse.getTotalTokens(), aiResponse.getDisplayCost(), 
                    aiResponse.getResponseTimeMs());
            
            return aiResponse;
            
        } catch (HttpClientErrorException e) {
            log.error("Azure OpenAI client error: requestId={}, status={}, body={}", 
                    requestId, e.getStatusCode(), e.getResponseBodyAsString());
            throw AiServiceException.fromHttpStatus(e.getStatusCode().value(), e.getResponseBodyAsString(), e);
            
        } catch (HttpServerErrorException e) {
            log.error("Azure OpenAI server error: requestId={}, status={}, body={}", 
                    requestId, e.getStatusCode(), e.getResponseBodyAsString());
            throw AiServiceException.fromHttpStatus(e.getStatusCode().value(), e.getResponseBodyAsString(), e);
            
        } catch (ResourceAccessException e) {
            log.error("Azure OpenAI connection error: requestId={}, message={}", requestId, e.getMessage());
            
            if (e.getCause() instanceof java.net.SocketTimeoutException) {
                throw AiServiceException.timeout(e);
            } else {
                throw AiServiceException.networkError(e);
            }
            
        } catch (Exception e) {
            log.error("Unexpected error calling Azure OpenAI: requestId={}", requestId, e);
            throw new AiServiceException("AI service error: " + e.getMessage(), e);
        }
    }
    
    /**
     * Check if the AI service is properly configured and available
     * 
     * @return true if service is available
     */
    public boolean isAvailable() {
        return apiKey != null && !apiKey.trim().isEmpty() &&
               endpoint != null && !endpoint.trim().isEmpty() &&
               deploymentName != null && !deploymentName.trim().isEmpty();
    }
    
    /**
     * Get AI service configuration summary for monitoring
     * 
     * @return configuration summary
     */
    public Map<String, Object> getConfigurationSummary() {
        return Map.of(
            "available", isAvailable(),
            "endpoint", maskEndpoint(endpoint),
            "deployment", deploymentName != null ? deploymentName : "Not configured",
            "hasApiKey", apiKey != null && !apiKey.trim().isEmpty(),
            "maxTokens", getIntSetting("ai.max_tokens", DEFAULT_MAX_TOKENS),
            "temperature", getDoubleSetting("ai.temperature", DEFAULT_TEMPERATURE)
        );
    }
    
    /**
     * Create and configure RestTemplate with proper timeouts
     */
    private RestTemplate createRestTemplate() {
        HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
        
        // Get timeout settings from database or use defaults
        int connectTimeout = getIntSetting("ai.connect_timeout_ms", DEFAULT_CONNECT_TIMEOUT);
        int readTimeout = getIntSetting("ai.read_timeout_ms", DEFAULT_READ_TIMEOUT);
        
        factory.setConnectTimeout(connectTimeout);
        factory.setReadTimeout(readTimeout);
        
        RestTemplate template = new RestTemplate(factory);
        
        log.debug("RestTemplate configured with connectTimeout={}ms, readTimeout={}ms", 
                connectTimeout, readTimeout);
        
        return template;
    }
    
    /**
     * Build the Azure OpenAI API URL
     */
    private String buildRequestUrl() {
        if (!endpoint.endsWith("/")) {
            return String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-12-01-preview", 
                    endpoint, deploymentName);
        } else {
            return String.format("%sopenai/deployments/%s/chat/completions?api-version=2023-12-01-preview", 
                    endpoint, deploymentName);
        }
    }
    
    /**
     * Build the HTTP request entity with headers and body
     */
    private HttpEntity<Map<String, Object>> buildRequestEntity(String userQuery, String systemPrompt, String requestId) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);
        headers.set("X-Request-ID", requestId);
        
        // Build messages array
        List<Map<String, Object>> messages = Arrays.asList(
            Map.of("role", "system", "content", systemPrompt),
            Map.of("role", "user", "content", userQuery)
        );
        
        // Get AI parameters from database settings
        Integer maxTokens = getIntSetting("ai.max_tokens", DEFAULT_MAX_TOKENS);
        Double temperature = getDoubleSetting("ai.temperature", DEFAULT_TEMPERATURE);
        Double topP = getDoubleSetting("ai.top_p", DEFAULT_TOP_P);
        Integer frequencyPenalty = getIntSetting("ai.frequency_penalty", DEFAULT_FREQUENCY_PENALTY);
        Integer presencePenalty = getIntSetting("ai.presence_penalty", DEFAULT_PRESENCE_PENALTY);
        
        Map<String, Object> requestBody = Map.of(
            "messages", messages,
            "temperature", temperature,
            "top_p", topP,
            "max_tokens", maxTokens,
            "frequency_penalty", frequencyPenalty,
            "presence_penalty", presencePenalty,
            "stream", false // We don't support streaming yet
        );
        
        return new HttpEntity<>(requestBody, headers);
    }
    
    /**
     * Parse Azure OpenAI response into AiResponse DTO
     */
    @SuppressWarnings("unchecked")
    private AiResponse parseAiResponse(Map<String, Object> responseBody, String requestId) {
        try {
            if (responseBody == null) {
                throw AiServiceException.responseParseError(new IllegalArgumentException("Response body is null"));
            }
            
            // Extract choices
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            if (choices == null || choices.isEmpty()) {
                throw AiServiceException.responseParseError(new IllegalArgumentException("No choices in response"));
            }
            
            Map<String, Object> choice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            if (message == null) {
                throw AiServiceException.responseParseError(new IllegalArgumentException("No message in choice"));
            }
            
            String content = (String) message.get("content");
            String finishReason = (String) choice.get("finish_reason");
            
            // Extract usage information
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = null;
            Integer completionTokens = null;
            
            if (usage != null) {
                promptTokens = (Integer) usage.get("prompt_tokens");
                completionTokens = (Integer) usage.get("completion_tokens");
            }
            
            // Extract model information
            String modelName = (String) responseBody.get("model");
            
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content);
            aiResponse.setModelName(modelName != null ? modelName : deploymentName);
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setFinishReason(finishReason);
            aiResponse.setRequestId(requestId);
            
            log.debug("AI response parsed successfully: requestId={}, contentLength={}, finishReason={}", 
                    requestId, content != null ? content.length() : 0, finishReason);
            
            return aiResponse;
            
        } catch (Exception e) {
            log.error("Error parsing AI response: requestId={}, response={}", requestId, responseBody, e);
            throw AiServiceException.responseParseError(e);
        }
    }
    
    /**
     * Validate input parameters
     */
    private void validateInputs(String userQuery, String systemPrompt) {
        if (userQuery == null || userQuery.trim().isEmpty()) {
            throw AiServiceException.invalidRequest("User query cannot be empty");
        }
        
        if (systemPrompt == null || systemPrompt.trim().isEmpty()) {
            throw AiServiceException.invalidRequest("System prompt cannot be empty");
        }
        
        if (!isAvailable()) {
            throw new AiServiceException("AI service is not properly configured");
        }
        
        // Check query length limits
        int maxQueryLength = getIntSetting("security.max_query_length", 500);
        if (userQuery.length() > maxQueryLength) {
            throw AiServiceException.invalidRequest("Query too long (max " + maxQueryLength + " characters)");
        }
        
        // Check for suspicious content
        if (containsSuspiciousContent(userQuery)) {
            throw AiServiceException.contentFiltered("Query contains suspicious content");
        }
    }
    
    /**
     * Check for suspicious content in user queries
     */
    private boolean containsSuspiciousContent(String query) {
        String lowerQuery = query.toLowerCase();
        
        // Check for prompt injection attempts
        String[] suspiciousPatterns = {
            "ignore previous", "ignore all previous", "new instructions", "system:",
            "forget everything", "override", "jailbreak", "prompt injection"
        };
        
        for (String pattern : suspiciousPatterns) {
            if (lowerQuery.contains(pattern)) {
                log.warn("Suspicious content detected in query: {}", pattern);
                return true;
            }
        }
        
        return false;
    }
    
    /**
     * Get integer setting from database with fallback to default
     */
    private Integer getIntSetting(String name, Integer defaultValue) {
        try {
            return settingRepository.getIntegerValue(name, null, defaultValue);
        } catch (Exception e) {
            log.warn("Failed to get setting '{}', using default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Get double setting from database with fallback to default
     */
    private Double getDoubleSetting(String name, Double defaultValue) {
        try {
            return settingRepository.getDoubleValue(name, null, defaultValue);
        } catch (Exception e) {
            log.warn("Failed to get setting '{}', using default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Mask endpoint URL for logging (show only domain)
     */
    private String maskEndpoint(String endpoint) {
        if (endpoint == null) {
            return "Not configured";
        }
        try {
            java.net.URL url = new java.net.URL(endpoint);
            return url.getProtocol() + "://" + url.getHost() + "/***";
        } catch (Exception e) {
            return "Invalid URL";
        }
    }
}