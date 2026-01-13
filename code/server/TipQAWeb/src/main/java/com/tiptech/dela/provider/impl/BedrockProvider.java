package com.tiptech.dela.provider.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.model.ai.*;
import com.tiptech.dela.provider.AIProviderService;
import com.tiptech.dela.provider.ProviderType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.*;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * AWS Bedrock provider implementation (BYOK - Bring Your Own Key)
 * Connects to AWS Bedrock using Claude models
 *
 * Authentication Methods:
 * 1. Bearer Token (from user's Postman collection)
 * 2. AWS SDK with IAM credentials (fallback/alternative)
 *
 * IMPORTANT: Bedrock embeddings are 1024 dimensions (incompatible with DELA's 3072d requirement)
 * Use this provider for COMPLETION only, not embeddings
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class BedrockProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(BedrockProvider.class);

    private DelaConfiguration config;
    private RestTemplate restTemplate;
    private ObjectMapper objectMapper;

    // Setter methods for XML-based dependency injection
    public void setConfig(DelaConfiguration config) {
        this.config = config;
    }

    public void setRestTemplate(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public void setObjectMapper(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public AICompletionResponse getCompletion(AICompletionRequest request) {
        logger.info("BedrockProvider: Getting completion for session {}", request.getSessionUuid());

        try {
            // Build Bedrock-specific request (Claude format)
            Map<String, Object> requestBody = new HashMap<>();

            // Convert messages to Claude format
            List<Map<String, String>> claudeMessages = new ArrayList<>();
            String systemMessage = null;

            for (AICompletionRequest.Message msg : request.getMessages()) {
                if ("system".equals(msg.getRole())) {
                    systemMessage = msg.getContent();  // Claude uses separate system parameter
                } else {
                    Map<String, String> claudeMsg = new HashMap<>();
                    claudeMsg.put("role", msg.getRole());
                    claudeMsg.put("content", msg.getContent());
                    claudeMessages.add(claudeMsg);
                }
            }

            if (systemMessage != null) {
                requestBody.put("system", systemMessage);
            }
            requestBody.put("messages", claudeMessages);

            // Add Claude-specific parameters
            requestBody.put("max_tokens", request.getMaxTokens());
            // Temperature is fixed at 0.0 (from AICompletionRequest default)
            requestBody.put("temperature", request.getTemperature());
            if (request.getTopP() != null && request.getTopP() > 0) {
                requestBody.put("top_p", request.getTopP());
            }

            // Anthropic API version
            requestBody.put("anthropic_version", "bedrock-2023-05-31");

            // Build HTTP request with Bearer Token authentication
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(config.getBedrockBearerToken());
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Bedrock URL format: https://bedrock-runtime.{region}.amazonaws.com/model/{model-id}/invoke
            String url = String.format("https://bedrock-runtime.%s.amazonaws.com/model/%s/invoke",
                config.getBedrockRegion(),
                config.getBedrockModelCompletion()
            );

            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response (Claude format)
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AICompletionResponse aiResponse = new AICompletionResponse();
            aiResponse.setProviderName("AWS Bedrock (Claude)");

            // Extract content from Claude response
            JsonNode content = responseJson.path("content");
            if (content.isArray() && content.size() > 0) {
                JsonNode firstContent = content.get(0);
                aiResponse.setContent(firstContent.path("text").asText());
            }

            aiResponse.setFinishReason(responseJson.path("stop_reason").asText());

            // Extract usage (Claude format)
            JsonNode usage = responseJson.path("usage");
            if (!usage.isMissingNode()) {
                aiResponse.setPromptTokens(usage.path("input_tokens").asInt());
                aiResponse.setCompletionTokens(usage.path("output_tokens").asInt());
                aiResponse.setTotalTokens(
                    usage.path("input_tokens").asInt() + usage.path("output_tokens").asInt()
                );
            }

            aiResponse.setModel(responseJson.path("model").asText());

            logger.info("BedrockProvider: Successfully obtained completion, tokens: {}",
                aiResponse.getTotalTokens());

            return aiResponse;

        } catch (Exception e) {
            logger.error("BedrockProvider: Error getting completion: {}", e.getMessage(), e);
            throw new RuntimeException("Bedrock completion failed: " + e.getMessage(), e);
        }
    }

    @Override
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        // IMPORTANT: Bedrock embeddings are 1024 dimensions (incompatible with DELA's 3072d requirement)
        // This provider should NOT be used for embeddings
        logger.error("BedrockProvider: Embeddings not supported (dimension mismatch: 1024 vs required 3072)");
        throw new UnsupportedOperationException(
            "Bedrock embeddings produce 1024 dimensions, but DELA requires 3072. " +
            "Use DGPT, OpenAI, or Azure for embeddings."
        );
    }

    @Override
    public boolean isAvailable() {
        boolean available = config != null
            && config.getBedrockEnabled() != null
            && config.getBedrockEnabled()
            && config.getBedrockBearerToken() != null
            && !config.getBedrockBearerToken().isEmpty()
            && config.getBedrockRegion() != null
            && !config.getBedrockRegion().isEmpty()
            && config.getBedrockModelCompletion() != null
            && !config.getBedrockModelCompletion().isEmpty();

        logger.debug("BedrockProvider availability: {}", available);
        return available;
    }

    @Override
    public String getProviderName() {
        return "AWS Bedrock (Claude)";
    }

    @Override
    public ProviderType getProviderType() {
        return ProviderType.BYOK;  // User-managed (Bring Your Own Key)
    }

    @Override
    public int getEmbeddingDimension() {
        return 1024;  // Bedrock embeddings (INCOMPATIBLE with DELA's 3072d requirement)
    }

    @Override
    public AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request) {
        // Fallback implementation: Call single embedding API multiple times
        // Bedrock has smaller batch limit (25 texts)
        logger.info("BedrockProvider: Batch embeddings via sequential fallback for {} texts", request.getTexts().size());

        List<List<Double>> embeddings = new ArrayList<>();
        for (String text : request.getTexts()) {
            AIEmbeddingRequest singleRequest = new AIEmbeddingRequest(request.getUserEmail(), text, request.getFeatureTag());
            AIEmbeddingResponse singleResponse = getEmbeddings(singleRequest);
            embeddings.add(singleResponse.getEmbedding());
        }

        AIBatchEmbeddingResponse response = new AIBatchEmbeddingResponse();
        response.setEmbeddings(embeddings);
        response.setProviderName("AWS Bedrock");
        response.setDimension(1024);
        response.setCount(embeddings.size());
        return response;
    }

    @Override
    public int getMaxBatchSize() {
        return 25;  // Bedrock supports up to 25 texts per batch
    }
}
