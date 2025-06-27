package com.tip.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.config.AzureOpenAiConfigurationProperties;
import com.tip.config.NlsConfigurationProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Service for Azure OpenAI integration
 * Handles AI model communication, token tracking, and cost calculation
 */
@Service
public class AiService {

    private static final Logger logger = LoggerFactory.getLogger(AiService.class);

    // Azure OpenAI pricing (per 1K tokens) - these should be configurable
    private static final BigDecimal GPT_35_TURBO_INPUT_COST = new BigDecimal("0.0015");
    private static final BigDecimal GPT_35_TURBO_OUTPUT_COST = new BigDecimal("0.002");
    private static final BigDecimal GPT_4_INPUT_COST = new BigDecimal("0.03");
    private static final BigDecimal GPT_4_OUTPUT_COST = new BigDecimal("0.06");

    private final AzureOpenAiConfigurationProperties azureConfig;
    private final NlsConfigurationProperties nlsConfig;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Autowired
    public AiService(AzureOpenAiConfigurationProperties azureConfig,
                    NlsConfigurationProperties nlsConfig,
                    RestTemplate restTemplate,
                    ObjectMapper objectMapper) {
        this.azureConfig = azureConfig;
        this.nlsConfig = nlsConfig;
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }

    /**
     * Generate AI response for natural language query
     */
    public AiResponse generateResponse(String systemPrompt, String userQuery) {
        long startTime = System.currentTimeMillis();
        
        try {
            logger.debug("Generating AI response for query length: {}", userQuery.length());

            // Validate configuration
            azureConfig.validate();

            // Prepare request payload
            Map<String, Object> requestBody = createRequestBody(systemPrompt, userQuery);

            // Set up headers
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("api-key", azureConfig.getKey());

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

            // Make API call
            String url = azureConfig.getChatCompletionsUrl();
            logger.debug("Calling Azure OpenAI API: {}", url);

            ResponseEntity<String> response = restTemplate.exchange(
                url, HttpMethod.POST, entity, String.class);

            if (response.getStatusCode() == HttpStatus.OK) {
                return parseSuccessResponse(response.getBody(), startTime);
            } else {
                logger.error("Azure OpenAI API returned status: {}", response.getStatusCode());
                return AiResponse.error("Azure OpenAI API error: " + response.getStatusCode());
            }

        } catch (HttpClientErrorException e) {
            logger.error("Client error calling Azure OpenAI API: {}", e.getMessage());
            return handleClientError(e);
        } catch (HttpServerErrorException e) {
            logger.error("Server error calling Azure OpenAI API: {}", e.getMessage());
            return AiResponse.error("Azure OpenAI service temporarily unavailable");
        } catch (ResourceAccessException e) {
            logger.error("Network error calling Azure OpenAI API: {}", e.getMessage());
            return AiResponse.error("Network error connecting to Azure OpenAI service");
        } catch (Exception e) {
            logger.error("Unexpected error calling Azure OpenAI API", e);
            return AiResponse.error("Unexpected error: " + e.getMessage());
        }
    }

    /**
     * Create request body for Azure OpenAI API
     */
    private Map<String, Object> createRequestBody(String systemPrompt, String userQuery) {
        Map<String, Object> requestBody = new HashMap<>();
        
        // Messages array
        List<Map<String, String>> messages = List.of(
            Map.of("role", "system", "content", systemPrompt),
            Map.of("role", "user", "content", userQuery)
        );
        
        requestBody.put("messages", messages);
        requestBody.put("max_tokens", nlsConfig.getAi().getMaxTokens());
        requestBody.put("temperature", nlsConfig.getAi().getTemperature());
        requestBody.put("top_p", 0.95);
        requestBody.put("frequency_penalty", 0);
        requestBody.put("presence_penalty", 0);
        requestBody.put("stop", null);

        return requestBody;
    }

    /**
     * Parse successful API response
     */
    private AiResponse parseSuccessResponse(String responseBody, long startTime) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            
            // Extract content
            JsonNode choices = root.get("choices");
            if (choices == null || choices.size() == 0) {
                return AiResponse.error("No choices in API response");
            }

            JsonNode message = choices.get(0).get("message");
            if (message == null) {
                return AiResponse.error("No message in API response");
            }

            String content = message.get("content").asText();
            
            // Extract usage information
            JsonNode usage = root.get("usage");
            Integer promptTokens = usage != null ? usage.get("prompt_tokens").asInt() : null;
            Integer completionTokens = usage != null ? usage.get("completion_tokens").asInt() : null;
            Integer totalTokens = usage != null ? usage.get("total_tokens").asInt() : null;

            // Calculate cost
            BigDecimal cost = calculateCost(promptTokens, completionTokens);

            // Extract model name
            String model = root.has("model") ? root.get("model").asText() : azureConfig.getDeployment();

            long processingTime = System.currentTimeMillis() - startTime;
            logger.info("AI response generated in {}ms, tokens: {}/{}/{}, cost: ${}", 
                       processingTime, promptTokens, completionTokens, totalTokens, cost);

            return AiResponse.success(content, model, promptTokens, completionTokens, cost);

        } catch (Exception e) {
            logger.error("Error parsing Azure OpenAI response", e);
            return AiResponse.error("Error parsing AI response: " + e.getMessage());
        }
    }

    /**
     * Handle client errors (4xx)
     */
    private AiResponse handleClientError(HttpClientErrorException e) {
        if (e.getStatusCode() == HttpStatus.UNAUTHORIZED) {
            return AiResponse.error("Invalid Azure OpenAI API key");
        } else if (e.getStatusCode() == HttpStatus.TOO_MANY_REQUESTS) {
            return AiResponse.error("Rate limit exceeded. Please try again later.");
        } else if (e.getStatusCode() == HttpStatus.BAD_REQUEST) {
            try {
                JsonNode errorBody = objectMapper.readTree(e.getResponseBodyAsString());
                String errorMessage = errorBody.has("error") ? 
                    errorBody.get("error").get("message").asText() : "Bad request";
                return AiResponse.error("Azure OpenAI API error: " + errorMessage);
            } catch (Exception parseError) {
                return AiResponse.error("Invalid request to Azure OpenAI API");
            }
        } else {
            return AiResponse.error("Azure OpenAI API client error: " + e.getStatusCode());
        }
    }

    /**
     * Calculate cost based on token usage
     */
    private BigDecimal calculateCost(Integer promptTokens, Integer completionTokens) {
        if (promptTokens == null || completionTokens == null) {
            return BigDecimal.ZERO;
        }

        // Determine model type from deployment name
        String deployment = azureConfig.getDeployment().toLowerCase();
        BigDecimal inputCost, outputCost;

        if (deployment.contains("gpt-4")) {
            inputCost = GPT_4_INPUT_COST;
            outputCost = GPT_4_OUTPUT_COST;
        } else {
            inputCost = GPT_35_TURBO_INPUT_COST;
            outputCost = GPT_35_TURBO_OUTPUT_COST;
        }

        // Calculate cost per 1K tokens
        BigDecimal promptCost = inputCost.multiply(BigDecimal.valueOf(promptTokens))
                                       .divide(BigDecimal.valueOf(1000), 6, BigDecimal.ROUND_HALF_UP);
        BigDecimal completionCost = outputCost.multiply(BigDecimal.valueOf(completionTokens))
                                            .divide(BigDecimal.valueOf(1000), 6, BigDecimal.ROUND_HALF_UP);

        return promptCost.add(completionCost);
    }

    /**
     * Test Azure OpenAI connectivity
     */
    public boolean testConnection() {
        try {
            AiResponse response = generateResponse(
                "You are a helpful assistant. Respond with 'OK' to confirm connection.",
                "Test connection"
            );
            return response.isSuccess() && response.getContent().contains("OK");
        } catch (Exception e) {
            logger.error("Connection test failed", e);
            return false;
        }
    }

    /**
     * AI Response wrapper class
     */
    public static class AiResponse {
        private final boolean success;
        private final String content;
        private final String error;
        private final String model;
        private final Integer promptTokens;
        private final Integer completionTokens;
        private final BigDecimal cost;

        private AiResponse(boolean success, String content, String error, String model,
                          Integer promptTokens, Integer completionTokens, BigDecimal cost) {
            this.success = success;
            this.content = content;
            this.error = error;
            this.model = model;
            this.promptTokens = promptTokens;
            this.completionTokens = completionTokens;
            this.cost = cost;
        }

        public static AiResponse success(String content, String model, Integer promptTokens, 
                                       Integer completionTokens, BigDecimal cost) {
            return new AiResponse(true, content, null, model, promptTokens, completionTokens, cost);
        }

        public static AiResponse error(String error) {
            return new AiResponse(false, null, error, null, null, null, null);
        }

        // Getters
        public boolean isSuccess() { return success; }
        public String getContent() { return content; }
        public String getError() { return error; }
        public String getModel() { return model; }
        public Integer getPromptTokens() { return promptTokens; }
        public Integer getCompletionTokens() { return completionTokens; }
        public BigDecimal getCost() { return cost; }
        
        public Integer getTotalTokens() {
            return (promptTokens != null && completionTokens != null) ? 
                   promptTokens + completionTokens : null;
        }

        @Override
        public String toString() {
            return "AiResponse{" +
                    "success=" + success +
                    ", content='" + (content != null ? content.substring(0, Math.min(50, content.length())) + "..." : null) + '\'' +
                    ", error='" + error + '\'' +
                    ", model='" + model + '\'' +
                    ", promptTokens=" + promptTokens +
                    ", completionTokens=" + completionTokens +
                    ", cost=" + cost +
                    '}';
        }
    }
}