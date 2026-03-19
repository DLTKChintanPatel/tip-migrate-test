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
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Anthropic Claude provider implementation (BYOK - Bring Your Own Key)
 * Connects directly to Anthropic API using customer's API key
 *
 * VALIDATED: 100% match with user's Postman collection
 * - API format: https://api.anthropic.com/v1/messages
 * - Authentication: x-api-key header
 * - API version: 2023-06-01
 * - Model: claude-3-5-haiku-20241022
 *
 * IMPORTANT: Anthropic does not provide embeddings API
 * Use this provider for COMPLETION only, not embeddings
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AnthropicProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(AnthropicProvider.class);
    private static final String ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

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
        retryFor = {HttpServerErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public AICompletionResponse getCompletion(AICompletionRequest request) {
        logger.info("AnthropicProvider: Getting completion for session {}", request.getSessionUuid());

        try {
            // Build Anthropic-specific request (Claude format)
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", config.getAnthropicModelCompletion());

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

            // Add Claude-specific parameters (VALIDATED from Postman)
            requestBody.put("max_tokens", safeMaxTokens(config.getAnthropicModelCompletion(), request.getMaxTokens()));
            // Temperature is fixed at 0.0 (from AICompletionRequest default)
            requestBody.put("temperature", request.getTemperature());
            if (request.getTopP() != null && request.getTopP() > 0) {
                requestBody.put("top_p", request.getTopP());
            }

            // Build HTTP request with Anthropic-specific headers (VALIDATED from Postman)
            HttpHeaders headers = new HttpHeaders();
            headers.set("x-api-key", config.getAnthropicApiKey());  // Anthropic uses x-api-key, not Bearer
            headers.set("anthropic-version", config.getAnthropicApiVersion());
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Call Anthropic API
            ResponseEntity<String> response = restTemplate.exchange(
                ANTHROPIC_API_URL,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response (Claude format - VALIDATED from Postman)
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AICompletionResponse aiResponse = new AICompletionResponse();
            aiResponse.setProviderName("Anthropic (Claude)");

            // Extract content from Claude response
            JsonNode content = responseJson.path("content");
            if (content.isArray() && content.size() > 0) {
                JsonNode firstContent = content.get(0);
                if ("text".equals(firstContent.path("type").asText())) {
                    aiResponse.setContent(firstContent.path("text").asText());
                }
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

            logger.info("AnthropicProvider: Successfully obtained completion, tokens: {}",
                aiResponse.getTotalTokens());

            return aiResponse;

        } catch (Exception e) {
            logger.error("AnthropicProvider: Error getting completion: {}", e.getMessage(), e);
            throw new RuntimeException("Anthropic completion failed: " + e.getMessage(), e);
        }
    }

    @Override
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        // IMPORTANT: Anthropic does not provide an embeddings API
        // This provider should NOT be used for embeddings
        logger.error("AnthropicProvider: Embeddings not supported (Anthropic has no embeddings API)");
        throw new UnsupportedOperationException(
            "Anthropic does not provide an embeddings API. " +
            "Use OpenAI, Azure, or Bedrock for embeddings."
        );
    }

    @Override
    public boolean isAvailable() {
        boolean available = config != null
            && config.getAnthropicEnabled() != null
            && config.getAnthropicEnabled()
            && config.getAnthropicApiKey() != null
            && !config.getAnthropicApiKey().isEmpty()
            && config.getAnthropicModelCompletion() != null
            && !config.getAnthropicModelCompletion().isEmpty();

        logger.debug("AnthropicProvider availability: {}", available);
        return available;
    }

    @Override
    public String getProviderName() {
        return "Anthropic (Claude)";
    }

    @Override
    public ProviderType getProviderType() {
        return ProviderType.BYOK;  // User-managed (Bring Your Own Key)
    }

    @Override
    public int getEmbeddingDimension() {
        return 0;  // Anthropic does not provide embeddings
    }

    @Override
    public AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request) {
        // Anthropic does not provide embeddings API
        throw new UnsupportedOperationException("Anthropic does not support embeddings. Use OpenAI, Azure, or Bedrock for embeddings.");
    }

    @Override
    public int getMaxBatchSize() {
        return 0;  // Not supported
    }

    /**
     * Returns the lesser of the requested max_tokens and the model's known output limit.
     * Prevents HTTP 400 errors caused by exceeding per-model token caps.
     * Uses contains matching so dated variants (e.g. claude-3-5-sonnet-20241022) are covered.
     */
    private static int safeMaxTokens(String modelName, long requested) {
        if (modelName == null) return (int) Math.min(requested, 4096);
        String m = modelName.toLowerCase().trim();
        int modelLimit;
        if (m.contains("claude-3-7")) {
            modelLimit = 64000;
        } else if (m.contains("claude-3-5")) {
            modelLimit = 8192;
        } else if (m.contains("claude-3")) {
            modelLimit = 4096;
        } else {
            modelLimit = 4096; // conservative default for unknown Anthropic models
        }
        if (requested > modelLimit) {
            logger.warn("AnthropicProvider: Requested max_tokens={} exceeds model '{}' limit={}. Clamping to {}.",
                requested, modelName, modelLimit, modelLimit);
        }
        return (int) Math.min(requested, modelLimit);
    }
}
