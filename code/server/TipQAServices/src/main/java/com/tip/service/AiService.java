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
     * Send request to Azure OpenAI API
     * 
     * @param userQuery user's natural language query
     * @param systemPrompt system prompt for AI context
     * @return AI response with content and usage metrics
     */
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        long startTime = System.currentTimeMillis();
        
        try {
            log.debug("Sending request to Azure OpenAI: queryLength={}, promptLength={}", 
                    userQuery != null ? userQuery.length() : 0,
                    systemPrompt != null ? systemPrompt.length() : 0);

            // Build API URL
            String url = String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-05-15", 
                    endpoint.replaceAll("/$", ""), deploymentName);

            // Build headers
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("api-key", apiKey);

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
            log.error("Azure OpenAI client error: status={}, body={}", 
                    e.getStatusCode(), e.getResponseBodyAsString());
            return AiResponse.error("AI service client error: " + e.getMessage());
            
        } catch (HttpServerErrorException e) {
            log.error("Azure OpenAI server error: status={}, body={}", 
                    e.getStatusCode(), e.getResponseBodyAsString());
            return AiResponse.error("AI service server error: " + e.getMessage());
            
        } catch (ResourceAccessException e) {
            log.error("Azure OpenAI connection error", e);
            return AiResponse.error("AI service connection error: " + e.getMessage());
            
        } catch (Exception e) {
            log.error("Unexpected error calling Azure OpenAI", e);
            return AiResponse.error("AI service error: " + e.getMessage());
        }
    }

    /**
     * Parse Azure OpenAI API response
     * 
     * @param responseBody response body map
     * @return parsed AI response
     */
    @SuppressWarnings("unchecked")
    private AiResponse parseAiResponse(Map<String, Object> responseBody) {
        try {
            // Extract content from choices
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            if (choices == null || choices.isEmpty()) {
                throw new RuntimeException("No choices in API response");
            }
            
            Map<String, Object> choice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            String content = (String) message.get("content");

            // Extract usage information
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = (Integer) usage.get("prompt_tokens");
            Integer completionTokens = (Integer) usage.get("completion_tokens");

            // Build AI response
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content);
            aiResponse.setModelName(deploymentName);
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setCost(aiResponse.calculateCost());
            aiResponse.setSuccess(true);

            log.debug("AI response parsed: promptTokens={}, completionTokens={}, cost={}", 
                    promptTokens, completionTokens, aiResponse.getFormattedCost());

            return aiResponse;

        } catch (Exception e) {
            log.error("Error parsing AI response: {}", responseBody, e);
            return AiResponse.error("Failed to parse AI response: " + e.getMessage());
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
        config.put("connectTimeoutMs", CONNECT_TIMEOUT_MS);
        config.put("readTimeoutMs", READ_TIMEOUT_MS);
        config.put("apiKeyConfigured", apiKey != null && !apiKey.trim().isEmpty());
        
        return config;
    }

    /**
     * Custom exception for AI service errors
     */
    public static class AiServiceException extends RuntimeException {
        public AiServiceException(String message, Throwable cause) {
            super(message, cause);
        }
        
        public AiServiceException(String message) {
            super(message);
        }
    }
}