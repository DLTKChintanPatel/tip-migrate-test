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
 * Azure OpenAI provider implementation (BYOK - Bring Your Own Key)
 * Connects to customer's private Azure OpenAI deployment
 *
 * Benefits:
 * - Data stays in customer's Azure tenant (compliance)
 * - Cost transparency via Azure billing
 * - Private deployment (network isolation)
 * - Enterprise Agreement discounts
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AzureOpenAIProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(AzureOpenAIProvider.class);
    private static final String AZURE_API_VERSION = "2024-08-01-preview";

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
        logger.info("AzureOpenAIProvider: Getting completion for session {}", request.getSessionUuid());

        try {
            // Build Azure OpenAI-specific request
            Map<String, Object> requestBody = new HashMap<>();

            // Convert messages
            List<Map<String, String>> azureMessages = new ArrayList<>();
            for (AICompletionRequest.Message msg : request.getMessages()) {
                Map<String, String> azureMsg = new HashMap<>();
                azureMsg.put("role", msg.getRole());
                azureMsg.put("content", msg.getContent());
                azureMessages.add(azureMsg);
            }
            requestBody.put("messages", azureMessages);

            // Add parameters
            // Temperature is fixed at 0.0 (from AICompletionRequest default)
            requestBody.put("temperature", request.getTemperature());
            requestBody.put("max_tokens", safeMaxTokens(config.getAzureDeploymentCompletion(), request.getMaxTokens()));
            if (request.getTopP() != null && request.getTopP() > 0) {
                requestBody.put("top_p", request.getTopP());
            }

            // Build HTTP request with Azure-specific headers
            HttpHeaders headers = new HttpHeaders();
            headers.set("api-key", config.getAzureApiKey());  // Azure uses 'api-key' header, not Bearer
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Azure URL format: https://{endpoint}/openai/deployments/{deployment}/chat/completions?api-version={version}
            String url = String.format("%s/openai/deployments/%s/chat/completions?api-version=%s",
                config.getAzureEndpoint().replaceAll("/$", ""),  // Remove trailing slash
                config.getAzureDeploymentCompletion(),
                AZURE_API_VERSION
            );

            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response (same format as OpenAI)
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AICompletionResponse aiResponse = new AICompletionResponse();
            aiResponse.setProviderName("Azure OpenAI");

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

            logger.info("AzureOpenAIProvider: Successfully obtained completion, tokens: {}",
                aiResponse.getTotalTokens());

            return aiResponse;

        } catch (Exception e) {
            logger.error("AzureOpenAIProvider: Error getting completion: {}", e.getMessage(), e);
            throw new RuntimeException("Azure OpenAI completion failed: " + e.getMessage(), e);
        }
    }

    @Override
    @Retryable(
        retryFor = {HttpServerErrorException.class},
        maxAttempts = 3,
        backoff = @Backoff(delay = 2000, multiplier = 2.0, maxDelay = 10000)
    )
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        logger.debug("AzureOpenAIProvider: Getting embeddings for text length: {}", request.getText().length());

        try {
            // Build Azure OpenAI embeddings request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("input", request.getText());

            // Build HTTP request with Azure-specific headers
            HttpHeaders headers = new HttpHeaders();
            headers.set("api-key", config.getAzureApiKey());
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> httpRequest = new HttpEntity<>(requestBody, headers);

            // Azure URL format: https://{endpoint}/openai/deployments/{deployment}/embeddings?api-version={version}
            String url = String.format("%s/openai/deployments/%s/embeddings?api-version=%s",
                config.getAzureEndpoint().replaceAll("/$", ""),
                config.getAzureDeploymentEmbedding(),
                AZURE_API_VERSION
            );

            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                httpRequest,
                String.class
            );

            // Parse response (same format as OpenAI)
            JsonNode responseJson = objectMapper.readTree(response.getBody());
            AIEmbeddingResponse aiResponse = new AIEmbeddingResponse();
            aiResponse.setProviderName("Azure OpenAI");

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

            logger.debug("AzureOpenAIProvider: Successfully obtained embeddings, dimension: {}",
                aiResponse.getDimension());

            return aiResponse;

        } catch (Exception e) {
            logger.error("AzureOpenAIProvider: Error getting embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("Azure OpenAI embeddings failed: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean isAvailable() {
        boolean available = config != null
            && config.getAzureEnabled() != null
            && config.getAzureEnabled()
            && config.getAzureApiKey() != null
            && !config.getAzureApiKey().isEmpty()
            && config.getAzureEndpoint() != null
            && !config.getAzureEndpoint().isEmpty()
            && config.getAzureDeploymentCompletion() != null
            && !config.getAzureDeploymentCompletion().isEmpty();

        logger.debug("AzureOpenAIProvider availability: {}", available);
        return available;
    }

    @Override
    public String getProviderName() {
        return "Azure OpenAI";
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
        // Sequential fallback: calls /embeddings once per text.
        // Future optimization: Azure OpenAI supports up to 2048 inputs per request via the
        // same /embeddings endpoint using an array for "input". Consolidating into a
        // single call would reduce latency by up to 50x for large batches.
        logger.info("AzureOpenAIProvider: Batch embeddings via sequential fallback for {} texts", request.getTexts().size());

        List<List<Double>> embeddings = new ArrayList<>();
        for (String text : request.getTexts()) {
            AIEmbeddingRequest singleRequest = new AIEmbeddingRequest(request.getUserEmail(), text, request.getFeatureTag());
            AIEmbeddingResponse singleResponse = getEmbeddings(singleRequest);
            embeddings.add(singleResponse.getEmbedding());
        }

        AIBatchEmbeddingResponse response = new AIBatchEmbeddingResponse();
        response.setEmbeddings(embeddings);
        response.setProviderName("Azure OpenAI");
        response.setDimension(3072);
        response.setCount(embeddings.size());
        return response;
    }

    @Override
    public int getMaxBatchSize() {
        return 2048;  // Azure OpenAI supports up to 2048 texts per batch
    }

    /**
     * Returns the lesser of the requested max_tokens and the model's known output limit.
     * Azure uses deployment names (not model names), so pattern matching is best-effort.
     * If the deployment name contains a recognisable model hint it is used; otherwise
     * a conservative 4096 default is applied.
     */
    private static int safeMaxTokens(String deploymentName, long requested) {
        if (deploymentName == null) return (int) Math.min(requested, 4096);
        String m = deploymentName.toLowerCase().trim();
        int modelLimit;
        if (m.contains("o1") || m.contains("o3")) {
            modelLimit = 100000;
        } else if (m.contains("gpt-4o")) {
            modelLimit = 16384;
        } else if (m.contains("gpt-4")) {
            modelLimit = 4096;
        } else if (m.contains("gpt-35") || m.contains("gpt-3.5")) {
            modelLimit = 4096;
        } else {
            modelLimit = 4096; // conservative default — Azure deployment names can be arbitrary
        }
        if (requested > modelLimit) {
            logger.warn("AzureOpenAIProvider: Requested max_tokens={} exceeds deployment '{}' limit={}. Clamping to {}.",
                requested, deploymentName, modelLimit, modelLimit);
        }
        return (int) Math.min(requested, modelLimit);
    }
}
