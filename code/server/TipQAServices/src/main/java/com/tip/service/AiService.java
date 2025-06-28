package com.tip.service;

import com.tip.dto.nls.AiResponse;
import com.tip.entity.NlsSetting;
import com.tip.repository.NlsSettingRepository;
import com.tip.service.exception.AiServiceException;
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
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Azure OpenAI integration service
 * Handles communication with Azure OpenAI API for natural language processing
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Service(value = "AiService")
@Slf4j
public class AiService {

    private final RestTemplate restTemplate;
    private final NlsSettingRepository settingRepository;
    
    // Azure OpenAI configuration from application properties
    private final String apiKey;
    private final String endpoint;
    private final String deploymentName;
    
    // Default configuration values
    private static final int DEFAULT_MAX_TOKENS = 1000;
    private static final double DEFAULT_TEMPERATURE = 0.7;
    private static final double DEFAULT_TOP_P = 0.95;
    private static final int DEFAULT_FREQUENCY_PENALTY = 0;
    private static final int DEFAULT_PRESENCE_PENALTY = 0;
    
    // Timeout configuration
    private static final int CONNECT_TIMEOUT_MS = 30000; // 30 seconds
    private static final int READ_TIMEOUT_MS = 60000;    // 60 seconds
    
    // Retry configuration
    private static final int DEFAULT_MAX_RETRIES = 3;
    private static final long DEFAULT_RETRY_DELAY_MS = 1000; // 1 second
    private static final double RETRY_BACKOFF_MULTIPLIER = 2.0;
    
    // Monitoring metrics
    private final AtomicLong totalRequests = new AtomicLong(0);
    private final AtomicLong successfulRequests = new AtomicLong(0);
    private final AtomicLong failedRequests = new AtomicLong(0);
    private final AtomicLong retriedRequests = new AtomicLong(0);
    private volatile long lastRequestTimestamp = 0;
    private volatile long lastSuccessTimestamp = 0;

    /**
     * Constructor with dependency injection
     * 
     * @param apiKey Azure OpenAI API key
     * @param endpoint Azure OpenAI endpoint URL
     * @param deploymentName Azure OpenAI deployment name
     * @param settingRepository repository for dynamic settings
     */
    @Autowired
    public AiService(
            @Value("${ai.azure.key:#{null}}") String apiKey,
            @Value("${ai.azure.endpoint:#{null}}") String endpoint,
            @Value("${ai.azure.deployment:#{null}}") String deploymentName,
            NlsSettingRepository settingRepository) {
        
        this.apiKey = apiKey;
        this.endpoint = endpoint;
        this.deploymentName = deploymentName;
        this.settingRepository = settingRepository;
        
        // Configure RestTemplate with timeouts
        this.restTemplate = new RestTemplate();
        HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
        factory.setConnectTimeout(CONNECT_TIMEOUT_MS);
        factory.setReadTimeout(READ_TIMEOUT_MS);
        this.restTemplate.setRequestFactory(factory);
        
        log.info("AiService initialized with deployment: {}", deploymentName);
    }

    /**
     * Post-construct validation of configuration
     */
    @PostConstruct
    public void validateConfiguration() {
        List<String> missingConfig = new ArrayList<>();
        
        if (apiKey == null || apiKey.trim().isEmpty()) {
            missingConfig.add("ai.azure.key");
        }
        if (endpoint == null || endpoint.trim().isEmpty()) {
            missingConfig.add("ai.azure.endpoint");
        }
        if (deploymentName == null || deploymentName.trim().isEmpty()) {
            missingConfig.add("ai.azure.deployment");
        }
        
        if (!missingConfig.isEmpty()) {
            String message = "Missing required Azure OpenAI configuration: " + String.join(", ", missingConfig);
            log.error(message);
            throw new IllegalStateException(message);
        }
        
        log.info("Azure OpenAI configuration validated successfully");
    }

    /**
     * Send request to Azure OpenAI API with retry logic
     * 
     * @param userQuery user's natural language query
     * @param systemPrompt system prompt for AI context
     * @return AI response with content and usage metrics
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        long startTime = System.currentTimeMillis();
        totalRequests.incrementAndGet();
        lastRequestTimestamp = startTime;
        
        // Get retry configuration from settings
        int maxRetries = getIntSetting("ai.max_retries", DEFAULT_MAX_RETRIES);
        long retryDelayMs = getLongSetting("ai.retry_delay_ms", DEFAULT_RETRY_DELAY_MS);
        
        AiServiceException lastException = null;
        
        for (int attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                if (attempt > 0) {
                    log.info("Retrying Azure OpenAI request (attempt {}/{})", attempt + 1, maxRetries + 1);
                    retriedRequests.incrementAndGet();
                    
                    // Exponential backoff
                    long delay = (long) (retryDelayMs * Math.pow(RETRY_BACKOFF_MULTIPLIER, attempt - 1));
                    Thread.sleep(delay);
                }
                
                log.debug("Sending request to Azure OpenAI: queryLength={}, promptLength={}, attempt={}", 
                        userQuery != null ? userQuery.length() : 0,
                        systemPrompt != null ? systemPrompt.length() : 0,
                        attempt + 1);

                // Execute the request
                AiResponse response = executeRequest(userQuery, systemPrompt, startTime);
                
                // Success - update metrics
                successfulRequests.incrementAndGet();
                lastSuccessTimestamp = System.currentTimeMillis();
                
                log.debug("Azure OpenAI request successful after {} attempts", attempt + 1);
                return response;

            } catch (AiServiceException e) {
                lastException = e;
                
                log.warn("Azure OpenAI request failed (attempt {}/{}): {} - {}", 
                        attempt + 1, maxRetries + 1, e.getErrorCode(), e.getMessage());
                
                // Don't retry non-retryable errors
                if (!e.isRetryable() || attempt >= maxRetries) {
                    break;
                }
                
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                lastException = AiServiceException.connectionError("Request interrupted", e);
                break;
                
            } catch (Exception e) {
                lastException = new AiServiceException("Unexpected error during Azure OpenAI request", e);
                log.error("Unexpected error in Azure OpenAI request (attempt {}/{})", attempt + 1, maxRetries + 1, e);
                
                // For unexpected errors, only retry if it's a network-related issue
                if (attempt >= maxRetries || !isNetworkRelatedError(e)) {
                    break;
                }
            }
        }
        
        // All retries failed
        failedRequests.incrementAndGet();
        log.error("Azure OpenAI request failed after {} attempts: {}", maxRetries + 1, 
                lastException != null ? lastException.getMessage() : "Unknown error");
        
        return AiResponse.error(lastException != null ? lastException.getMessage() : "Request failed after retries");
    }

    /**
     * Execute a single Azure OpenAI API request
     * 
     * @param userQuery user's natural language query
     * @param systemPrompt system prompt for AI context
     * @param startTime request start time for duration calculation
     * @return AI response
     * @throws AiServiceException if request fails
     */
    private AiResponse executeRequest(String userQuery, String systemPrompt, long startTime) throws AiServiceException {
        try {
            // Build API URL
            String url = String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-05-15", 
                    endpoint.replaceAll("/$", ""), deploymentName);

            // Build headers
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("api-key", apiKey);
            headers.set("User-Agent", "TIP-NLS-Service/1.0");

            // Build messages
            List<Map<String, Object>> messages = Arrays.asList(
                Map.of("role", "system", "content", systemPrompt),
                Map.of("role", "user", "content", userQuery)
            );

            // Get dynamic settings from database
            int maxTokens = getIntSetting("ai.max_tokens", DEFAULT_MAX_TOKENS);
            double temperature = getDoubleSetting("ai.temperature", DEFAULT_TEMPERATURE);

            // Build request body
            Map<String, Object> requestBody = Map.of(
                "messages", messages,
                "temperature", temperature,
                "top_p", DEFAULT_TOP_P,
                "max_tokens", maxTokens,
                "frequency_penalty", DEFAULT_FREQUENCY_PENALTY,
                "presence_penalty", DEFAULT_PRESENCE_PENALTY
            );

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

            log.debug("Making Azure OpenAI API call: url={}", url);

            // Make API call
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, entity, Map.class);
            
            long duration = System.currentTimeMillis() - startTime;
            log.debug("Azure OpenAI API call completed in {}ms", duration);

            // Parse and return response
            AiResponse aiResponse = parseAiResponse(response.getBody());
            aiResponse.setDurationMs(duration);
            
            return aiResponse;

        } catch (HttpClientErrorException e) {
            String responseBody = e.getResponseBodyAsString();
            log.error("Azure OpenAI client error: status={}, body={}", e.getStatusCode(), responseBody);
            
            throw AiServiceException.clientError(
                "AI service client error: " + e.getMessage(), 
                e.getStatusCode().value(), 
                responseBody
            );
            
        } catch (HttpServerErrorException e) {
            String responseBody = e.getResponseBodyAsString();
            log.error("Azure OpenAI server error: status={}, body={}", e.getStatusCode(), responseBody);
            
            throw AiServiceException.serverError(
                "AI service server error: " + e.getMessage(), 
                e.getStatusCode().value(), 
                responseBody
            );
            
        } catch (ResourceAccessException e) {
            log.error("Azure OpenAI connection error", e);
            
            if (e.getMessage() != null && e.getMessage().toLowerCase().contains("timeout")) {
                throw AiServiceException.timeoutError("AI service timeout: " + e.getMessage(), e);
            } else {
                throw AiServiceException.connectionError("AI service connection error: " + e.getMessage(), e);
            }
            
        } catch (Exception e) {
            log.error("Unexpected error calling Azure OpenAI", e);
            throw new AiServiceException("Unexpected AI service error: " + e.getMessage(), e);
        }
    }

    /**
     * Check if an exception is network-related and potentially retryable
     * 
     * @param e the exception to check
     * @return true if it appears to be network-related
     */
    private boolean isNetworkRelatedError(Exception e) {
        if (e == null) return false;
        
        String className = e.getClass().getSimpleName().toLowerCase();
        String message = e.getMessage() != null ? e.getMessage().toLowerCase() : "";
        
        return className.contains("timeout") || className.contains("connection") || 
               className.contains("socket") || className.contains("network") ||
               message.contains("timeout") || message.contains("connection") ||
               message.contains("network") || message.contains("socket");
    }

    /**
     * Parse Azure OpenAI API response with enhanced error handling
     * 
     * @param responseBody response body map
     * @return parsed AI response
     * @throws AiServiceException if response cannot be parsed
     */
    @SuppressWarnings("unchecked")
    private AiResponse parseAiResponse(Map<String, Object> responseBody) throws AiServiceException {
        try {
            if (responseBody == null) {
                throw AiServiceException.responseParsingError("Response body is null", null, null);
            }

            // Extract content from choices
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            if (choices == null || choices.isEmpty()) {
                throw AiServiceException.responseParsingError("No choices in API response", null, 
                    responseBody.toString());
            }
            
            Map<String, Object> choice = choices.get(0);
            if (choice == null) {
                throw AiServiceException.responseParsingError("First choice is null", null, 
                    responseBody.toString());
            }

            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            if (message == null) {
                throw AiServiceException.responseParsingError("Message is null in choice", null, 
                    responseBody.toString());
            }

            String content = (String) message.get("content");
            if (content == null) {
                throw AiServiceException.responseParsingError("Content is null in message", null, 
                    responseBody.toString());
            }

            // Extract usage information
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = null;
            Integer completionTokens = null;
            
            if (usage != null) {
                promptTokens = (Integer) usage.get("prompt_tokens");
                completionTokens = (Integer) usage.get("completion_tokens");
            } else {
                log.warn("Usage information not available in response");
            }

            // Build AI response
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content);
            aiResponse.setModelName(deploymentName);
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setCost(aiResponse.calculateCost());
            aiResponse.setSuccess(true);

            log.debug("AI response parsed: promptTokens={}, completionTokens={}, cost={}, contentLength={}", 
                    promptTokens, completionTokens, aiResponse.getFormattedCost(), content.length());

            return aiResponse;

        } catch (AiServiceException e) {
            throw e; // Re-throw AiServiceException as-is
        } catch (ClassCastException e) {
            log.error("Type conversion error parsing AI response: {}", responseBody, e);
            throw AiServiceException.responseParsingError("Invalid response structure: " + e.getMessage(), e, 
                responseBody.toString());
        } catch (Exception e) {
            log.error("Unexpected error parsing AI response: {}", responseBody, e);
            throw AiServiceException.responseParsingError("Failed to parse AI response: " + e.getMessage(), e, 
                responseBody.toString());
        }
    }

    /**
     * Get integer setting from database with fallback to default
     * 
     * @param settingName setting name
     * @param defaultValue default value
     * @return setting value or default
     */
    private int getIntSetting(String settingName, int defaultValue) {
        try {
            return settingRepository.findSetting(settingName, null)
                    .map(setting -> {
                        try {
                            return Integer.parseInt(setting.getValue());
                        } catch (NumberFormatException e) {
                            log.warn("Invalid integer setting {}: {}", settingName, setting.getValue());
                            return defaultValue;
                        }
                    })
                    .orElse(defaultValue);
        } catch (Exception e) {
            log.warn("Failed to retrieve setting {}: {}", settingName, e.getMessage());
            return defaultValue;
        }
    }

    /**
     * Get double setting from database with fallback to default
     * 
     * @param settingName setting name
     * @param defaultValue default value
     * @return setting value or default
     */
    private double getDoubleSetting(String settingName, double defaultValue) {
        try {
            return settingRepository.findSetting(settingName, null)
                    .map(setting -> {
                        try {
                            return Double.parseDouble(setting.getValue());
                        } catch (NumberFormatException e) {
                            log.warn("Invalid double setting {}: {}", settingName, setting.getValue());
                            return defaultValue;
                        }
                    })
                    .orElse(defaultValue);
        } catch (Exception e) {
            log.warn("Failed to retrieve setting {}: {}", settingName, e.getMessage());
            return defaultValue;
        }
    }

    /**
     * Get long setting from database with fallback to default
     * 
     * @param settingName setting name
     * @param defaultValue default value
     * @return setting value or default
     */
    private long getLongSetting(String settingName, long defaultValue) {
        try {
            return settingRepository.findSetting(settingName, null)
                    .map(setting -> {
                        try {
                            return Long.parseLong(setting.getValue());
                        } catch (NumberFormatException e) {
                            log.warn("Invalid long setting {}: {}", settingName, setting.getValue());
                            return defaultValue;
                        }
                    })
                    .orElse(defaultValue);
        } catch (Exception e) {
            log.warn("Failed to retrieve setting {}: {}", settingName, e.getMessage());
            return defaultValue;
        }
    }

    /**
     * Test the AI service connection
     * 
     * @return test result map
     */
    public Map<String, Object> testConnection() {
        Map<String, Object> result = new HashMap<>();
        
        try {
            result.put("timestamp", new Date());
            result.put("endpoint", endpoint);
            result.put("deployment", deploymentName);
            
            // Simple test query
            String testQuery = "Test connection";
            String testPrompt = "You are a test assistant. Respond with 'OK' if you receive this message.";
            
            AiResponse testResponse = sendRequest(testQuery, testPrompt);
            
            if (testResponse.isSuccess()) {
                result.put("status", "SUCCESS");
                result.put("responseLength", testResponse.getContentLength());
                result.put("duration", testResponse.getFormattedDuration());
                result.put("cost", testResponse.getFormattedCost());
            } else {
                result.put("status", "FAILED");
                result.put("error", testResponse.getErrorMessage());
            }
            
        } catch (Exception e) {
            log.error("AI service connection test failed", e);
            result.put("status", "ERROR");
            result.put("error", e.getMessage());
        }
        
        return result;
    }

    /**
     * Get AI service configuration information
     * 
     * @return configuration map
     */
    public Map<String, Object> getConfiguration() {
        Map<String, Object> config = new HashMap<>();
        
        config.put("endpoint", endpoint);
        config.put("deployment", deploymentName);
        config.put("maxTokens", getIntSetting("ai.max_tokens", DEFAULT_MAX_TOKENS));
        config.put("temperature", getDoubleSetting("ai.temperature", DEFAULT_TEMPERATURE));
        config.put("maxRetries", getIntSetting("ai.max_retries", DEFAULT_MAX_RETRIES));
        config.put("retryDelayMs", getLongSetting("ai.retry_delay_ms", DEFAULT_RETRY_DELAY_MS));
        config.put("connectTimeoutMs", CONNECT_TIMEOUT_MS);
        config.put("readTimeoutMs", READ_TIMEOUT_MS);
        config.put("apiKeyConfigured", apiKey != null && !apiKey.trim().isEmpty());
        
        return config;
    }

    /**
     * Get comprehensive monitoring metrics for the AI service
     * 
     * @return metrics map with performance and usage data
     */
    public Map<String, Object> getMonitoringMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        // Request metrics
        long total = totalRequests.get();
        long successful = successfulRequests.get();
        long failed = failedRequests.get();
        long retried = retriedRequests.get();
        
        metrics.put("totalRequests", total);
        metrics.put("successfulRequests", successful);
        metrics.put("failedRequests", failed);
        metrics.put("retriedRequests", retried);
        
        // Success rate calculation
        if (total > 0) {
            double successRate = (double) successful / total * 100.0;
            double failureRate = (double) failed / total * 100.0;
            double retryRate = (double) retried / total * 100.0;
            
            metrics.put("successRate", Math.round(successRate * 100.0) / 100.0);
            metrics.put("failureRate", Math.round(failureRate * 100.0) / 100.0);
            metrics.put("retryRate", Math.round(retryRate * 100.0) / 100.0);
        } else {
            metrics.put("successRate", 0.0);
            metrics.put("failureRate", 0.0);
            metrics.put("retryRate", 0.0);
        }
        
        // Timing information
        long currentTime = System.currentTimeMillis();
        metrics.put("lastRequestTimestamp", lastRequestTimestamp);
        metrics.put("lastSuccessTimestamp", lastSuccessTimestamp);
        
        if (lastRequestTimestamp > 0) {
            metrics.put("timeSinceLastRequest", currentTime - lastRequestTimestamp);
        }
        
        if (lastSuccessTimestamp > 0) {
            metrics.put("timeSinceLastSuccess", currentTime - lastSuccessTimestamp);
        }
        
        // Service health indicators
        boolean isHealthy = true;
        List<String> healthIssues = new ArrayList<>();
        
        // Check if service has never succeeded
        if (total > 0 && successful == 0) {
            isHealthy = false;
            healthIssues.add("No successful requests");
        }
        
        // Check if failure rate is too high
        if (total >= 10 && failed > 0) {
            double failureRate = (double) failed / total;
            if (failureRate > 0.5) { // More than 50% failure rate
                isHealthy = false;
                healthIssues.add("High failure rate: " + Math.round(failureRate * 100) + "%");
            }
        }
        
        // Check if it's been too long since last success
        if (lastSuccessTimestamp > 0 && currentTime - lastSuccessTimestamp > 300000) { // 5 minutes
            isHealthy = false;
            healthIssues.add("No successful requests in last 5 minutes");
        }
        
        metrics.put("isHealthy", isHealthy);
        metrics.put("healthIssues", healthIssues);
        
        // Configuration status
        metrics.put("configurationValid", apiKey != null && !apiKey.trim().isEmpty() && 
                                         endpoint != null && !endpoint.trim().isEmpty() &&
                                         deploymentName != null && !deploymentName.trim().isEmpty());
        
        return metrics;
    }

    /**
     * Reset monitoring metrics (useful for testing or clearing statistics)
     */
    public void resetMetrics() {
        totalRequests.set(0);
        successfulRequests.set(0);
        failedRequests.set(0);
        retriedRequests.set(0);
        lastRequestTimestamp = 0;
        lastSuccessTimestamp = 0;
        
        log.info("AI service monitoring metrics reset");
    }

    /**
     * Check if the AI service is healthy based on recent performance
     * 
     * @return true if service appears to be functioning properly
     */
    public boolean isHealthy() {
        Map<String, Object> metrics = getMonitoringMetrics();
        return (Boolean) metrics.get("isHealthy");
    }

    /**
     * Get a detailed health status including issues
     * 
     * @return health status map
     */
    public Map<String, Object> getHealthStatus() {
        Map<String, Object> status = new HashMap<>();
        Map<String, Object> metrics = getMonitoringMetrics();
        
        status.put("healthy", metrics.get("isHealthy"));
        status.put("issues", metrics.get("healthIssues"));
        status.put("successRate", metrics.get("successRate"));
        status.put("totalRequests", metrics.get("totalRequests"));
        status.put("configurationValid", metrics.get("configurationValid"));
        
        if (metrics.containsKey("timeSinceLastSuccess")) {
            status.put("timeSinceLastSuccess", metrics.get("timeSinceLastSuccess"));
        }
        
        return status;
    }

}