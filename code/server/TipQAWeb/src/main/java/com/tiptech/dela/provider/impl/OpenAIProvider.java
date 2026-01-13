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
 * Direct OpenAI provider implementation (BYOK - Bring Your Own Key)
 * Connects directly to OpenAI API using customer's API key
 *
 * Benefits:
 * - Cost transparency (customer sees costs on OpenAI dashboard)
 * - No Deltek service overhead
 * - Direct access to latest OpenAI models
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class OpenAIProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(OpenAIProvider.class);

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
        logger.info("OpenAIProvider: Getting completion for session {}", request.getSessionUuid());

        try {
            // Build OpenAI-specific request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", config.getOpenaiModelCompletion());

            // Convert messages
            List<Map<String, String>> openaiMessages = new ArrayList<>();
            for (AICompletionRequest.Message msg : request.getMessages()) {
                Map<String, String> openaiMsg = new HashMap<>();
                openaiMsg.put("role", msg.getRole());
                openaiMsg.put("content", msg.getContent());
                openaiMessages.add(openaiMsg);
            }
            requestBody.put("messages", openaiMessages);

            // Add parameters
            // Temperature is fixed at 0.0 (from AICompletionRequest default)
            requestBody.put("temperature", request.getTemperature());
            requestBody.put("max_tokens", request.getMaxTokens());
            if (request.getTopP() != null && request.getTopP() > 0) {
                requestBody.put("top_p", request.getTopP());
            }

            // Build HTTP request
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(config.getOpenaiApiKey());
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Call OpenAI API
            String url = config.getOpenaiEndpoint() + "/chat/completions";
            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AICompletionResponse aiResponse = new AICompletionResponse();
            aiResponse.setProviderName("OpenAI");

            // Extract content
            JsonNode choices = responseJson.path("choices");
            if (choices.isArray() && choices.size() > 0) {
                JsonNode firstChoice = choices.get(0);
                aiResponse.setContent(firstChoice.path("message").path("content").asText());
                aiResponse.setFinishReason(firstChoice.path("finish_reason").asText());
            }

            // Extract usage
            JsonNode usage = responseJson.path("usage");
            if (!usage.isMissingNode()) {
                aiResponse.setPromptTokens(usage.path("prompt_tokens").asInt());
                aiResponse.setCompletionTokens(usage.path("completion_tokens").asInt());
                aiResponse.setTotalTokens(usage.path("total_tokens").asInt());
            }

            aiResponse.setModel(responseJson.path("model").asText());

            logger.info("OpenAIProvider: Successfully obtained completion, tokens: {}",
                aiResponse.getTotalTokens());

            return aiResponse;

        } catch (Exception e) {
            logger.error("OpenAIProvider: Error getting completion: {}", e.getMessage(), e);
            throw new RuntimeException("OpenAI completion failed: " + e.getMessage(), e);
        }
    }

    @Override
    @Retryable(
        retryFor = {HttpServerErrorException.class, HttpClientErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        logger.debug("OpenAIProvider: Getting embeddings for text length: {}", request.getText().length());

        try {
            // Build OpenAI embeddings request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", config.getOpenaiModelEmbedding());
            requestBody.put("input", request.getText());
            requestBody.put("encoding_format", "float");

            // Build HTTP request
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(config.getOpenaiApiKey());
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Call OpenAI API
            String url = config.getOpenaiEndpoint() + "/embeddings";
            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AIEmbeddingResponse aiResponse = new AIEmbeddingResponse();
            aiResponse.setProviderName("OpenAI");

            // Extract embedding vector
            JsonNode data = responseJson.path("data");
            if (data.isArray() && data.size() > 0) {
                JsonNode embeddingNode = data.get(0).path("embedding");
                List<Double> embedding = new ArrayList<>();
                for (JsonNode value : embeddingNode) {
                    embedding.add(value.asDouble());
                }
                aiResponse.setEmbedding(embedding);
                aiResponse.setDimension(embedding.size());
            }

            // Extract usage
            JsonNode usage = responseJson.path("usage");
            if (!usage.isMissingNode()) {
                aiResponse.setPromptTokens(usage.path("prompt_tokens").asInt());
            }

            aiResponse.setModel(responseJson.path("model").asText());

            logger.debug("OpenAIProvider: Successfully obtained embeddings, dimension: {}",
                aiResponse.getDimension());

            return aiResponse;

        } catch (Exception e) {
            logger.error("OpenAIProvider: Error getting embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("OpenAI embeddings failed: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean isAvailable() {
        boolean available = config != null
            && config.getOpenaiEnabled() != null
            && config.getOpenaiEnabled()
            && config.getOpenaiApiKey() != null
            && !config.getOpenaiApiKey().isEmpty()
            && config.getOpenaiEndpoint() != null
            && !config.getOpenaiEndpoint().isEmpty();

        logger.debug("OpenAIProvider availability: {}", available);
        return available;
    }

    @Override
    public String getProviderName() {
        return "OpenAI";
    }

    @Override
    public ProviderType getProviderType() {
        return ProviderType.BYOK;  // User-managed (Bring Your Own Key)
    }

    @Override
    public int getEmbeddingDimension() {
        return 3072;  // text-embedding-3-large produces 3072 dimensions
    }

    @Override
    public AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request) {
        // Fallback implementation: Call single embedding API multiple times
        // TODO: Implement native OpenAI batch API for better performance
        logger.info("OpenAIProvider: Batch embeddings via sequential fallback for {} texts", request.getTexts().size());

        List<List<Double>> embeddings = new ArrayList<>();
        for (String text : request.getTexts()) {
            AIEmbeddingRequest singleRequest = new AIEmbeddingRequest(request.getUserEmail(), text, request.getFeatureTag());
            AIEmbeddingResponse singleResponse = getEmbeddings(singleRequest);
            embeddings.add(singleResponse.getEmbedding());
        }

        AIBatchEmbeddingResponse response = new AIBatchEmbeddingResponse();
        response.setEmbeddings(embeddings);
        response.setProviderName("OpenAI");
        response.setDimension(3072);
        response.setCount(embeddings.size());
        return response;
    }

    @Override
    public int getMaxBatchSize() {
        return 2048;  // OpenAI supports up to 2048 texts per batch
    }
}
