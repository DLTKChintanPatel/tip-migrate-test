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

    // PHASE 2: Dynamic dimension detection cache
    private volatile Integer cachedDimension = null;
    private final Object dimensionLock = new Object();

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
            requestBody.put("max_tokens", safeMaxTokens(config.getOpenaiModelCompletion(), request.getMaxTokens()));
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
        retryFor = {HttpServerErrorException.class},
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
    public int detectAndCacheEmbeddingDimension() {
        // Return cached value if available
        if (cachedDimension != null) {
            logger.debug("OpenAIProvider: Returning cached dimension: {}d", cachedDimension);
            return cachedDimension;
        }

        // Double-checked locking for thread safety
        synchronized (dimensionLock) {
            if (cachedDimension != null) {
                return cachedDimension;
            }

            logger.info("OpenAIProvider: Detecting embedding dimension with test API call...");

            try {
                // Create test embedding request
                AIEmbeddingRequest testRequest = new AIEmbeddingRequest(
                    "system@dimension-detection",  // System user
                    "test",  // Simple test string
                    "dimension-detection"  // Feature tag
                );

                // Generate test embedding
                long startTime = System.currentTimeMillis();
                AIEmbeddingResponse testResponse = getEmbeddings(testRequest);
                long duration = System.currentTimeMillis() - startTime;

                // Extract dimension from response
                int detectedDimension = testResponse.getDimension();

                // Cache the result
                cachedDimension = detectedDimension;

                logger.info("OpenAIProvider: ✓ Detected dimension = {}d (detection took {}ms)",
                    detectedDimension, duration);

                return detectedDimension;

            } catch (Exception e) {
                logger.error("OpenAIProvider: ✗ Failed to detect dimension: {}", e.getMessage(), e);
                throw new RuntimeException(
                    "Failed to detect OpenAI embedding dimension. " +
                    "Check your API key and model configuration. Error: " + e.getMessage(),
                    e
                );
            }
        }
    }

    @Override
    public int getEmbeddingDimension() {
        // If dimension has been detected, return cached value
        if (cachedDimension != null) {
            return cachedDimension;
        }
        // Fallback: return typical OpenAI dimension (text-embedding-3-small default)
        logger.warn("OpenAIProvider: Dimension not yet detected, returning default 1536d");
        return 1536;  // Most common OpenAI dimension (text-embedding-3-small, ada-002)
    }

    @Override
    public AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request) {
        // Sequential fallback: calls /embeddings once per text.
        // Future optimization: OpenAI supports up to 2048 inputs per request via the
        // same /embeddings endpoint using an array for "input". Consolidating into a
        // single call would reduce latency by up to 50x for large batches.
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

    /**
     * Returns the lesser of the requested max_tokens and the model's known output limit.
     * Prevents HTTP 400 errors caused by exceeding per-model token caps.
     * Uses prefix/contains matching so dated variants (e.g. gpt-4-turbo-2024-04-09) are covered.
     */
    private static int safeMaxTokens(String modelName, long requested) {
        if (modelName == null) return (int) Math.min(requested, 4096);
        String m = modelName.toLowerCase().trim();
        int modelLimit;
        if (m.startsWith("o1") || m.startsWith("o3")) {
            modelLimit = 100000;
        } else if (m.contains("gpt-4o")) {
            modelLimit = 16384;
        } else if (m.contains("gpt-4")) {
            modelLimit = 4096;
        } else if (m.contains("gpt-3.5")) {
            modelLimit = 4096;
        } else {
            modelLimit = 4096; // conservative default for unknown OpenAI models
        }
        if (requested > modelLimit) {
            logger.warn("OpenAIProvider: Requested max_tokens={} exceeds model '{}' limit={}. Clamping to {}.",
                requested, modelName, modelLimit, modelLimit);
        }
        return (int) Math.min(requested, modelLimit);
    }
}
