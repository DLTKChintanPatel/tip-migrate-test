package com.tip.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.dto.nls.AiResponse;
import com.tip.exception.AiServiceException;
import com.tip.exception.NlsProcessingException;

import org.apache.hc.client5.http.impl.classic.CloseableHttpClient;
import org.apache.hc.client5.http.impl.classic.HttpClients;
import org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManager;
import org.apache.hc.client5.http.config.RequestConfig;
import org.apache.hc.core5.util.Timeout;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Service for integrating with Azure OpenAI API
 * Handles chat completions with comprehensive error handling, retry logic, and cost tracking
 */
@Service
public class AiService {
    
    private static final Logger log = LoggerFactory.getLogger(AiService.class);
    
    private final AiConfiguration aiConfiguration;
    private final NlsSettingService settingService;
    private final ObjectMapper objectMapper;
    private RestTemplate restTemplate;
    
    // Rate limiting and monitoring
    private final Map<String, List<Long>> requestHistory = new HashMap<>();
    private final Object rateLimitLock = new Object();
    
    @Autowired
    public AiService(AiConfiguration aiConfiguration, NlsSettingService settingService) {
        this.aiConfiguration = aiConfiguration;
        this.settingService = settingService;
        this.objectMapper = new ObjectMapper();
    }
    
    @PostConstruct
    public void init() {
        validateConfiguration();
        configureRestTemplate();
        log.info("AiService initialized with configuration: {}", aiConfiguration);
    }
    
    /**
     * Send a request to Azure OpenAI chat completions API
     * 
     * @param userQuery The user's natural language query
     * @param systemPrompt The system prompt for the AI
     * @return AiResponse containing the AI's response and metadata
     * @throws AiServiceException if the AI service encounters an error
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        return sendRequestWithRetry(userQuery, systemPrompt, 1);
    }
    
    /**
     * Send request with retry logic
     */
    private AiResponse sendRequestWithRetry(String userQuery, String systemPrompt, int attempt) {
        long startTime = System.currentTimeMillis();
        String requestId = generateRequestId();
        
        try {
            log.debug("Sending AI request (attempt {}/{}): requestId={}, queryLength={}", 
                attempt, aiConfiguration.getMaxRetryAttempts(), requestId, userQuery.length());
            
            // Check rate limits
            checkRateLimit();
            
            // Build request
            Map<String, Object> requestBody = buildChatCompletionRequest(userQuery, systemPrompt);
            HttpEntity<Map<String, Object>> entity = createHttpEntity(requestBody);
            
            // Send request
            ResponseEntity<Map> response = restTemplate.exchange(
                aiConfiguration.getChatCompletionsUrl(), 
                HttpMethod.POST, 
                entity, 
                Map.class
            );
            
            // Parse and return response
            AiResponse aiResponse = parseAzureOpenAIResponse(response.getBody());
            aiResponse.setRequestId(requestId);
            aiResponse.setProcessingTimeMs(System.currentTimeMillis() - startTime);
            
            log.info("AI request completed successfully: requestId={}, tokens={}/{}, cost=${:.4f}, time={}ms", 
                requestId, aiResponse.getPromptTokens(), aiResponse.getCompletionTokens(), 
                aiResponse.getCost(), aiResponse.getProcessingTimeMs());
            
            // Track successful request
            trackRequest();
            
            return aiResponse;
            
        } catch (HttpClientErrorException e) {
            return handleClientError(e, userQuery, systemPrompt, attempt, requestId, startTime);
        } catch (HttpServerErrorException e) {
            return handleServerError(e, userQuery, systemPrompt, attempt, requestId, startTime);
        } catch (ResourceAccessException e) {
            return handleConnectionError(e, userQuery, systemPrompt, attempt, requestId, startTime);
        } catch (Exception e) {
            long processingTime = System.currentTimeMillis() - startTime;
            log.error("Unexpected error in AI request: requestId={}, time={}ms", requestId, processingTime, e);
            throw new AiServiceException("Unexpected AI service error: " + e.getMessage(), e);
        }
    }
    
    /**
     * Build the chat completion request according to Azure OpenAI API v2023-05-15 format
     */
    private Map<String, Object> buildChatCompletionRequest(String userQuery, String systemPrompt) {
        // Get dynamic settings from database
        Integer maxTokens = settingService.getIntSetting("ai.max_tokens", aiConfiguration.getDefaultMaxTokens());
        Double temperature = settingService.getDoubleSetting("ai.temperature", aiConfiguration.getDefaultTemperature());
        Double topP = settingService.getDoubleSetting("ai.top_p", aiConfiguration.getDefaultTopP());
        Double frequencyPenalty = settingService.getDoubleSetting("ai.frequency_penalty", aiConfiguration.getDefaultFrequencyPenalty());
        Double presencePenalty = settingService.getDoubleSetting("ai.presence_penalty", aiConfiguration.getDefaultPresencePenalty());
        
        // Validate token limit
        if (maxTokens > aiConfiguration.getMaxTokensPerRequest()) {
            maxTokens = aiConfiguration.getMaxTokensPerRequest();
            log.warn("Max tokens capped at configuration limit: {}", maxTokens);
        }
        
        // Build messages array
        List<Map<String, Object>> messages = Arrays.asList(
            Map.of("role", "system", "content", systemPrompt),
            Map.of("role", "user", "content", userQuery)
        );
        
        // Build request body
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("messages", messages);
        requestBody.put("temperature", temperature);
        requestBody.put("top_p", topP);
        requestBody.put("max_tokens", maxTokens);
        requestBody.put("frequency_penalty", frequencyPenalty);
        requestBody.put("presence_penalty", presencePenalty);
        requestBody.put("stream", false); // We don't support streaming
        
        log.debug("Built chat completion request: maxTokens={}, temperature={}, topP={}", 
            maxTokens, temperature, topP);
        
        return requestBody;
    }
    
    /**
     * Create HTTP entity with proper headers
     */
    private HttpEntity<Map<String, Object>> createHttpEntity(Map<String, Object> requestBody) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", aiConfiguration.getKey());
        headers.set("User-Agent", "TIP-NLS-Service/1.0");
        
        return new HttpEntity<>(requestBody, headers);
    }
    
    /**
     * Parse Azure OpenAI API response
     */
    @SuppressWarnings("unchecked")
    private AiResponse parseAzureOpenAIResponse(Map<String, Object> responseBody) {
        try {
            // Extract choices
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            if (choices == null || choices.isEmpty()) {
                throw new AiServiceException("No choices in AI response");
            }
            
            Map<String, Object> choice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            String content = (String) message.get("content");
            
            if (content == null || content.trim().isEmpty()) {
                throw new AiServiceException("Empty content in AI response");
            }
            
            // Extract usage information
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = (Integer) usage.get("prompt_tokens");
            Integer completionTokens = (Integer) usage.get("completion_tokens");
            Integer totalTokens = (Integer) usage.get("total_tokens");
            
            // Create response object
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content.trim());
            aiResponse.setModelName(aiConfiguration.getDeployment());
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setTotalTokens(totalTokens);
            
            // Calculate cost
            Double cost = calculateCost(promptTokens, completionTokens);
            aiResponse.setCost(cost);
            
            return aiResponse;
            
        } catch (ClassCastException | NullPointerException e) {
            log.error("Error parsing AI response structure: {}", responseBody, e);
            throw new AiServiceException("Invalid AI response structure", e);
        }
    }
    
    /**
     * Calculate cost based on token usage
     */
    private Double calculateCost(Integer promptTokens, Integer completionTokens) {
        if (promptTokens == null || completionTokens == null) {
            return null;
        }
        
        double promptCost = (promptTokens / 1000.0) * aiConfiguration.getPromptTokenRate();
        double completionCost = (completionTokens / 1000.0) * aiConfiguration.getCompletionTokenRate();
        
        return promptCost + completionCost;
    }
    
    /**
     * Handle HTTP client errors (4xx)
     */
    private AiResponse handleClientError(HttpClientErrorException e, String userQuery, String systemPrompt, 
                                       int attempt, String requestId, long startTime) {
        long processingTime = System.currentTimeMillis() - startTime;
        int statusCode = e.getStatusCode().value();
        String responseBody = e.getResponseBodyAsString();
        
        log.error("AI service client error: requestId={}, status={}, body={}, time={}ms", 
            requestId, statusCode, responseBody, processingTime);
        
        // Handle specific client errors
        switch (statusCode) {
            case 400:
                throw new AiServiceException("Invalid request to AI service", "INVALID_REQUEST", statusCode, e);
            case 401:
                throw new AiServiceException("Authentication failed with AI service", "AUTH_FAILED", statusCode, e);
            case 403:
                throw new AiServiceException("Access forbidden to AI service", "ACCESS_FORBIDDEN", statusCode, e);
            case 429:
                // Rate limited - retry if possible
                if (attempt < aiConfiguration.getMaxRetryAttempts()) {
                    return retryWithDelay(userQuery, systemPrompt, attempt, "Rate limited");
                }
                throw new AiServiceException("AI service rate limited", "RATE_LIMITED", statusCode, e);
            default:
                throw new AiServiceException("AI service client error: " + e.getMessage(), "CLIENT_ERROR", statusCode, e);
        }
    }
    
    /**
     * Handle HTTP server errors (5xx)
     */
    private AiResponse handleServerError(HttpServerErrorException e, String userQuery, String systemPrompt, 
                                       int attempt, String requestId, long startTime) {
        long processingTime = System.currentTimeMillis() - startTime;
        int statusCode = e.getStatusCode().value();
        String responseBody = e.getResponseBodyAsString();
        
        log.error("AI service server error: requestId={}, status={}, body={}, time={}ms", 
            requestId, statusCode, responseBody, processingTime);
        
        // Retry server errors
        if (attempt < aiConfiguration.getMaxRetryAttempts()) {
            return retryWithDelay(userQuery, systemPrompt, attempt, "Server error");
        }
        
        throw new AiServiceException("AI service server error: " + e.getMessage(), "SERVER_ERROR", statusCode, e);
    }
    
    /**
     * Handle connection errors (timeouts, network issues)
     */
    private AiResponse handleConnectionError(ResourceAccessException e, String userQuery, String systemPrompt, 
                                          int attempt, String requestId, long startTime) {
        long processingTime = System.currentTimeMillis() - startTime;
        
        log.error("AI service connection error: requestId={}, time={}ms", requestId, processingTime, e);
        
        // Retry connection errors
        if (attempt < aiConfiguration.getMaxRetryAttempts()) {
            return retryWithDelay(userQuery, systemPrompt, attempt, "Connection error");
        }
        
        throw new AiServiceException("AI service connection error: " + e.getMessage(), "CONNECTION_ERROR", null, e);
    }
    
    /**
     * Retry request with exponential backoff delay
     */
    private AiResponse retryWithDelay(String userQuery, String systemPrompt, int attempt, String reason) {
        long delay = aiConfiguration.getRetryDelayMs() * (long) Math.pow(2, attempt - 1);
        
        log.warn("Retrying AI request in {}ms due to: {} (attempt {}/{})", 
            delay, reason, attempt + 1, aiConfiguration.getMaxRetryAttempts());
        
        try {
            Thread.sleep(delay);
        } catch (InterruptedException ie) {
            Thread.currentThread().interrupt();
            throw new AiServiceException("Retry interrupted", ie);
        }
        
        return sendRequestWithRetry(userQuery, systemPrompt, attempt + 1);
    }
    
    /**
     * Check rate limits before sending request
     */
    private void checkRateLimit() {
        synchronized (rateLimitLock) {
            String key = "requests";
            long now = System.currentTimeMillis();
            long oneMinuteAgo = now - TimeUnit.MINUTES.toMillis(1);
            
            // Clean old requests
            requestHistory.computeIfAbsent(key, k -> new ArrayList<>())
                         .removeIf(timestamp -> timestamp < oneMinuteAgo);
            
            List<Long> recentRequests = requestHistory.get(key);
            
            if (recentRequests.size() >= aiConfiguration.getMaxRequestsPerMinute()) {
                long oldestRequest = recentRequests.get(0);
                long waitTime = oldestRequest + TimeUnit.MINUTES.toMillis(1) - now;
                
                if (waitTime > 0) {
                    throw new AiServiceException(
                        String.format("Rate limit exceeded. Wait %d seconds", waitTime / 1000),
                        "RATE_LIMITED", 429);
                }
            }
        }
    }
    
    /**
     * Track successful request for rate limiting
     */
    private void trackRequest() {
        synchronized (rateLimitLock) {
            requestHistory.computeIfAbsent("requests", k -> new ArrayList<>())
                         .add(System.currentTimeMillis());
        }
    }
    
    /**
     * Configure RestTemplate with timeouts and connection pooling
     */
    private void configureRestTemplate() {
        // Configure HTTP client with connection pooling
        PoolingHttpClientConnectionManager connectionManager = new PoolingHttpClientConnectionManager();
        connectionManager.setMaxTotal(20);
        connectionManager.setDefaultMaxPerRoute(5);
        
        // Configure request timeouts
        RequestConfig requestConfig = RequestConfig.custom()
                .setConnectionRequestTimeout(Timeout.ofMilliseconds(5000))
                .setConnectTimeout(Timeout.ofMilliseconds(aiConfiguration.getConnectionTimeoutMs()))
                .setResponseTimeout(Timeout.ofMilliseconds(aiConfiguration.getReadTimeoutMs()))
                .build();
        
        CloseableHttpClient httpClient = HttpClients.custom()
                .setConnectionManager(connectionManager)
                .setDefaultRequestConfig(requestConfig)
                .build();
        
        HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory(httpClient);
        this.restTemplate = new RestTemplate(factory);
        
        log.info("RestTemplate configured with timeouts: connection={}ms, read={}ms", 
            aiConfiguration.getConnectionTimeoutMs(), aiConfiguration.getReadTimeoutMs());
    }
    
    /**
     * Validate Azure OpenAI configuration
     */
    private void validateConfiguration() {
        try {
            aiConfiguration.validate();
            log.info("Azure OpenAI configuration validated successfully");
        } catch (Exception e) {
            log.error("Invalid Azure OpenAI configuration", e);
            throw new NlsProcessingException.configurationError("Azure OpenAI configuration is invalid: " + e.getMessage());
        }
    }
    
    /**
     * Generate unique request ID for tracking
     */
    private String generateRequestId() {
        return "ai-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8);
    }
    
    /**
     * Get service health information
     */
    public Map<String, Object> getHealthInfo() {
        Map<String, Object> health = new HashMap<>();
        health.put("service", "AiService");
        health.put("status", "UP");
        health.put("endpoint", aiConfiguration.getEndpoint());
        health.put("deployment", aiConfiguration.getDeployment());
        health.put("apiVersion", aiConfiguration.getApiVersion());
        health.put("maxRetryAttempts", aiConfiguration.getMaxRetryAttempts());
        health.put("maxRequestsPerMinute", aiConfiguration.getMaxRequestsPerMinute());
        health.put("timestamp", LocalDateTime.now());
        
        synchronized (rateLimitLock) {
            List<Long> recentRequests = requestHistory.get("requests");
            health.put("recentRequestCount", recentRequests != null ? recentRequests.size() : 0);
        }
        
        return health;
    }
}