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
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * AWS Bedrock provider implementation (BYOK - Bring Your Own Key)
 *
 * Authentication Methods:
 * 1. Bearer Token (from user's Postman collection)
 * 2. AWS SDK with IAM credentials (fallback/alternative)
 *
 * Supported Models:
 * - Completion: Claude 3.5 Sonnet (anthropic.claude-3-5-sonnet-20240620-v1:0)
 * - Embeddings: Amazon Titan Embed v2 (amazon.titan-embed-text-v2:0) - 1024 dimensions
 *
 * Embeddings are stored in dela_embeddings_1024d table for optimal cost/performance.
 * Cost: ~70% cheaper than OpenAI text-embedding-3-large (3072d)
 *
 * @author Ramesh Kumar S
 * @version 2.1.0 - Added Bedrock Titan embedding support
 */
public class BedrockProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(BedrockProvider.class);

    private DelaConfiguration config;
    private RestTemplate restTemplate;
    private ObjectMapper objectMapper;

    // PHASE 2: Dynamic dimension detection cache
    private volatile Integer cachedDimension = null;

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
            requestBody.put("max_tokens", safeMaxTokens(config.getBedrockModelCompletion(), request.getMaxTokens()));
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
            headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));  // Required by Bedrock API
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
    @Retryable(
        retryFor = {HttpServerErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 1000, multiplier = 2.0, maxDelay = 5000)
    )
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        logger.info("BedrockProvider: Getting embeddings for text length: {}", request.getText().length());

        try {
            // Build Bedrock Titan embedding request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("inputText", request.getText());
            requestBody.put("dimensions", 1024);  // Titan v2 supports 1024 dimensions
            requestBody.put("normalize", true);   // Normalize vectors for cosine similarity

            // Build HTTP request with Bearer Token authentication
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(config.getBedrockBearerToken());
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));  // Required by Bedrock API
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Get embedding model from config (not hardcoded!)
            String embeddingModel = config.getBedrockModelEmbedding();

            logger.debug("BedrockProvider: Using embedding model from config: {}", embeddingModel);

            String url = String.format("https://bedrock-runtime.%s.amazonaws.com/model/%s/invoke",
                config.getBedrockRegion(),
                embeddingModel
            );

            logger.debug("BedrockProvider: Calling Bedrock embedding API - Model: {}, Region: {}",
                embeddingModel, config.getBedrockRegion());

            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response (Titan format)
            JsonNode responseJson = objectMapper.readTree(response.getBody());

            // Extract embedding array
            JsonNode embeddingNode = responseJson.path("embedding");
            if (embeddingNode.isMissingNode() || !embeddingNode.isArray()) {
                throw new RuntimeException("Invalid Bedrock embedding response: missing 'embedding' array");
            }

            // Convert to List<Double>
            List<Double> embedding = new ArrayList<>();
            for (JsonNode value : embeddingNode) {
                embedding.add(value.asDouble());
            }

            // Validate dimension
            if (embedding.size() != 1024) {
                logger.warn("BedrockProvider: Expected 1024 dimensions, got {}", embedding.size());
            }

            // Build response
            AIEmbeddingResponse aiResponse = new AIEmbeddingResponse();
            aiResponse.setEmbedding(embedding);
            aiResponse.setProviderName("AWS Bedrock (Titan)");
            aiResponse.setDimension(embedding.size());
            aiResponse.setModel(embeddingModel);

            logger.info("BedrockProvider: Successfully generated embedding ({}d)", embedding.size());

            return aiResponse;

        } catch (HttpClientErrorException | HttpServerErrorException e) {
            // Re-throw the original Spring exception type so @Retryable can intercept it.
            // Wrapping in RuntimeException here would hide the type and break the retry mechanism.
            logger.error("BedrockProvider: HTTP error getting embeddings: {} - {}",
                e.getStatusCode(), e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            logger.error("BedrockProvider: Error getting embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("Bedrock embedding failed: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean isAvailable() {
        // Check basic requirements (auth + region)
        boolean basicConfigured = config != null
            && config.getBedrockEnabled() != null
            && config.getBedrockEnabled()
            && config.getBedrockBearerToken() != null
            && !config.getBedrockBearerToken().isEmpty()
            && config.getBedrockRegion() != null
            && !config.getBedrockRegion().isEmpty();

        if (!basicConfigured) {
            logger.error("❌ BedrockProvider: NOT AVAILABLE - Basic config missing!");
            logger.error("  - config != null: {}", config != null);
            if (config != null) {
                logger.error("  - bedrockEnabled: {}", config.getBedrockEnabled());
                logger.error("  - bedrockBearerToken: {}", config.getBedrockBearerToken() != null ? "SET" : "NULL");
                logger.error("  - bedrockRegion: {}", config.getBedrockRegion());
            }
            return false;
        }

        // Check if at least ONE model is configured (completion OR embedding)
        boolean hasCompletionModel = config.getBedrockModelCompletion() != null
            && !config.getBedrockModelCompletion().isEmpty();
        boolean hasEmbeddingModel = config.getBedrockModelEmbedding() != null
            && !config.getBedrockModelEmbedding().isEmpty();

        boolean available = hasCompletionModel || hasEmbeddingModel;

        if (available) {
            logger.info("✅ BedrockProvider: Available - Region: {}, Completion: {}, Embedding: {}",
                config.getBedrockRegion(),
                hasCompletionModel ? config.getBedrockModelCompletion() : "NOT_CONFIGURED",
                hasEmbeddingModel ? config.getBedrockModelEmbedding() : "NOT_CONFIGURED");
        } else {
             logger.error("❌ BedrockProvider: NOT AVAILABLE - No models configured!");
            logger.error("  - bedrockEnabled: {}", config.getBedrockEnabled());
            logger.error("  - bedrockRegion: {}", config.getBedrockRegion());
            logger.error("  - bedrockModelCompletion: '{}' (null={}, empty={})",
                config.getBedrockModelCompletion(),
                config.getBedrockModelCompletion() == null,
                config.getBedrockModelCompletion() != null && config.getBedrockModelCompletion().isEmpty());
            logger.error("  - bedrockModelEmbedding: '{}' (null={}, empty={})",
                config.getBedrockModelEmbedding(),
                config.getBedrockModelEmbedding() == null,
                config.getBedrockModelEmbedding() != null && config.getBedrockModelEmbedding().isEmpty());
            logger.error("  → CHECK: Did GSetupConfigMapper set these values from G_SETUP?");
            logger.error("  → FIX: Verify AI_AGENT_COMPLETION_MODEL and AI_AGENT_EMBEDDING_DEPLOYMENT in G_SETUP table");
        }

        return available;
    }

    @Override
    public String getProviderName() {
        if (config == null) {
            return "AWS Bedrock";
        }

        // Extract model names dynamically from config (no hardcoding!)
        String completionModel = extractModelName(config.getBedrockModelCompletion());
        String embeddingModel = extractModelName(config.getBedrockModelEmbedding());

        // Build dynamic provider name showing both models
        if (completionModel != null && embeddingModel != null) {
            return String.format("AWS Bedrock (%s + %s)", completionModel, embeddingModel);
        } else if (completionModel != null) {
            return String.format("AWS Bedrock (%s)", completionModel);
        } else if (embeddingModel != null) {
            return String.format("AWS Bedrock (embedding: %s)", embeddingModel);
        } else {
            return "AWS Bedrock";
        }
    }

    /**
     * Extract readable model name from full model ID
     * Examples:
     *   "anthropic.claude-3-5-sonnet-20241022" → "claude-3-5-sonnet"
     *   "amazon.titan-embed-text-v2:0" → "titan-embed-text-v2"
     *   "cohere.embed-english-v3" → "embed-english-v3"
     */
    private String extractModelName(String fullModelId) {
        if (fullModelId == null || fullModelId.isEmpty()) {
            return null;
        }

        // Remove provider prefix (e.g., "anthropic.", "amazon.", "cohere.")
        String modelName = fullModelId;
        if (modelName.contains(".")) {
            modelName = modelName.substring(modelName.indexOf(".") + 1);
        }

        // Remove version suffix with colon (e.g., ":0")
        if (modelName.contains(":")) {
            modelName = modelName.substring(0, modelName.indexOf(":"));
        }

        // Remove date stamps (e.g., "-20241022", "-v1")
        modelName = modelName.replaceAll("-\\d{8}.*", "");  // Remove -YYYYMMDD and everything after
        modelName = modelName.replaceAll("-v\\d+:.*", "");  // Remove -v1: and everything after

        return modelName;
    }

    @Override
    public ProviderType getProviderType() {
        return ProviderType.BYOK;  // User-managed (Bring Your Own Key)
    }

    @Override
    public int detectAndCacheEmbeddingDimension() {
        // Return cached value if available
        if (cachedDimension != null) {
            logger.debug("BedrockProvider: Returning cached dimension: {}d", cachedDimension);
            return cachedDimension;
        }

        // Double-checked locking for thread safety
        synchronized (this) {
            if (cachedDimension != null) {
                return cachedDimension;
            }

            logger.info("BedrockProvider: Detecting embedding dimension with test API call...");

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

                logger.info("BedrockProvider: ✓ Detected dimension = {}d (detection took {}ms)",
                    detectedDimension, duration);

                return detectedDimension;

            } catch (Exception e) {
                logger.error("BedrockProvider: ✗ Failed to detect dimension: {}", e.getMessage(), e);
                throw new RuntimeException(
                    "Failed to detect Bedrock embedding dimension. " +
                    "Check your bearer token and region configuration. Error: " + e.getMessage(),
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
        // Fallback: return typical Bedrock Titan dimension
        logger.warn("BedrockProvider: Dimension not yet detected, returning default 1024d");
        return 1024;  // Bedrock Titan embeddings (routes to dela_embeddings_1024d table)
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

    /**
     * Returns the lesser of the requested max_tokens and the model's known output limit.
     * Bedrock model IDs include a provider prefix (e.g. "anthropic.claude-3-5-sonnet-20240620-v1:0"),
     * so matching is done on the full ID which contains the model family name.
     */
    private static int safeMaxTokens(String modelId, long requested) {
        if (modelId == null) return (int) Math.min(requested, 4096);
        String m = modelId.toLowerCase().trim();
        int modelLimit;
        if (m.contains("claude-3-7")) {
            modelLimit = 64000;
        } else if (m.contains("claude-3-5")) {
            modelLimit = 8192;
        } else if (m.contains("claude-3")) {
            modelLimit = 4096;
        } else if (m.contains("claude")) {
            modelLimit = 4096; // older Claude versions
        } else if (m.contains("titan")) {
            modelLimit = 8192;
        } else {
            modelLimit = 4096; // conservative default for unknown Bedrock models
        }
        if (requested > modelLimit) {
            logger.warn("BedrockProvider: Requested max_tokens={} exceeds model '{}' limit={}. Clamping to {}.",
                requested, modelId, modelLimit, modelLimit);
        }
        return (int) Math.min(requested, modelLimit);
    }
}
