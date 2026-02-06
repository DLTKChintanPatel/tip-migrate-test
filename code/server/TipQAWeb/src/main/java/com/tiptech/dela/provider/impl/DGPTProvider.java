package com.tiptech.dela.provider.impl;

/*
 * ============================================================================
 * DGPTProvider - DISABLED for BYOK (Bring Your Own Key) Implementation
 * ============================================================================
 *
 * This provider has been commented out as part of the BYOK architecture.
 * DELA now uses direct BYOK providers (Anthropic, Bedrock, OpenAI, Azure)
 * that pull configuration dynamically from the G_SETUP table.
 *
 * REASON FOR DISABLING:
 * - BYOK requires direct API access to AI providers
 * - DGPT is a Deltek-managed service that wraps OpenAI/Azure
 * - Cannot support customer-managed API keys through DGPT
 * - Customers need full transparency and control over API costs
 *
 * MIGRATION PATH:
 * - Use AnthropicProvider for Anthropic Claude
 * - Use BedrockProvider for AWS Bedrock
 * - Use OpenAIProvider for direct OpenAI access
 * - Use AzureOpenAIProvider for Azure OpenAI deployments
 *
 * TO RE-ENABLE (if needed):
 * 1. Uncomment this entire file
 * 2. Uncomment dgptProvider bean in dela-context.xml
 * 3. Add dgptProvider to AIProviderFactory in dela-context.xml
 * 4. Update AIProviderFactory.init() to register DGPT
 *
 * ============================================================================
 */

import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.model.ai.*;
import com.tiptech.dela.model.dgpt.DGPTCompletionRequest;
import com.tiptech.dela.model.dgpt.DGPTCompletionResponse;
import com.tiptech.dela.provider.AIProviderService;
import com.tiptech.dela.provider.ProviderType;
import com.tiptech.dela.service.DGPTService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.List;

/**
 * Adapter for existing DGPTService to implement AIProviderService interface
 * ZERO modifications to DGPTService - this is a pure adapter pattern
 *
 * DGPTService = Deltek-managed service wrapping OpenAI/Azure with JWT auth
 *
 * @author Ramesh Kumar S
 * @version 2.1.0 - Added batch embedding support for 10-50x performance improvement
 *
 * STATUS: DISABLED FOR BYOK - See comment block above
 */
/*
public class DGPTProvider implements AIProviderService {

    private static final Logger logger = LoggerFactory.getLogger(DGPTProvider.class);

    private DGPTService dgptService;
    private DelaConfiguration config;

    // Setter methods for XML-based dependency injection
    public void setDgptService(DGPTService dgptService) {
        this.dgptService = dgptService;
    }

    public void setConfig(DelaConfiguration config) {
        this.config = config;
    }

    @Override
    public AICompletionResponse getCompletion(AICompletionRequest request) {
        logger.info("DGPTProvider: Getting completion for session {}", request.getSessionUuid());

        try {
            // Convert unified request to DGPT-specific format
            List<DGPTCompletionRequest.Message> dgptMessages = new ArrayList<>();
            for (AICompletionRequest.Message msg : request.getMessages()) {
                DGPTCompletionRequest.Message dgptMsg = new DGPTCompletionRequest.Message();
                dgptMsg.setRole(msg.getRole());
                dgptMsg.setContent(msg.getContent());
                dgptMessages.add(dgptMsg);
            }

            // Call existing DGPTService (ZERO modifications to DGPTService)
            DGPTCompletionResponse dgptResponse = dgptService.getCompletion(
                request.getUserEmail(),
                dgptMessages,
                request.getSessionUuid(),
                request.getCompletionIndex(),
                request.getFeatureTag()
            );

            // Convert DGPT response to unified format
            AICompletionResponse response = new AICompletionResponse();
            response.setProviderName("DGPT");

            if (dgptResponse.getCompletion() != null
                && dgptResponse.getCompletion().getChoices() != null
                && !dgptResponse.getCompletion().getChoices().isEmpty()) {

                DGPTCompletionResponse.Choice firstChoice = dgptResponse.getCompletion().getChoices().get(0);
                if (firstChoice.getMessage() != null) {
                    response.setContent(firstChoice.getMessage().getContent());
                    response.setFinishReason(firstChoice.getFinishReason());
                }
            }

            if (dgptResponse.getCompletion() != null && dgptResponse.getCompletion().getUsage() != null) {
                DGPTCompletionResponse.Usage usage = dgptResponse.getCompletion().getUsage();
                response.setPromptTokens(usage.getPromptTokens());
                response.setCompletionTokens(usage.getCompletionTokens());
                response.setTotalTokens(usage.getTotalTokens());
            }

            if (dgptResponse.getCompletion() != null) {
                response.setModel(dgptResponse.getCompletion().getModel());
            }

            logger.info("DGPTProvider: Successfully obtained completion, tokens: {}",
                response.getTotalTokens());

            return response;

        } catch (Exception e) {
            logger.error("DGPTProvider: Error getting completion: {}", e.getMessage(), e);
            throw new RuntimeException("DGPT completion failed: " + e.getMessage(), e);
        }
    }

    @Override
    public AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request) {
        logger.debug("DGPTProvider: Getting embeddings for text length: {}", request.getText().length());

        try {
            // Call existing DGPTService (ZERO modifications to DGPTService)
            List<Double> embeddingVector = dgptService.getEmbeddings(
                request.getUserEmail(),
                request.getText(),
                request.getFeatureTag()
            );

            // Convert to unified format
            AIEmbeddingResponse response = new AIEmbeddingResponse();
            response.setEmbedding(embeddingVector);
            response.setProviderName("DGPT");
            response.setDimension(embeddingVector.size());
            response.setModel(config.getDgptPreferredEmbeddingModel());

            logger.debug("DGPTProvider: Successfully obtained embeddings, dimension: {}",
                embeddingVector.size());

            return response;

        } catch (Exception e) {
            logger.error("DGPTProvider: Error getting embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("DGPT embeddings failed: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean isAvailable() {
        // Check if DGPT configuration is present
        boolean available = config != null
            && config.getDgptAuthEndpoint() != null
            && !config.getDgptAuthEndpoint().isEmpty()
            && config.getDgptSystemBearerToken() != null
            && !config.getDgptSystemBearerToken().isEmpty();

        logger.debug("DGPTProvider availability: {}", available);
        return available;
    }

    @Override
    public String getProviderName() {
        return "DGPT";
    }

    @Override
    public ProviderType getProviderType() {
        return ProviderType.MANAGED;  // Deltek-managed service
    }

    @Override
    public int getEmbeddingDimension() {
        return 3072;  // text-embedding-3-large produces 3072 dimensions
    }

    @Override
    public AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request) {
        logger.info("DGPTProvider: Getting BATCH embeddings for {} texts", request.getTexts().size());

        try {
            // Call DGPTService batch method
            List<List<Double>> embeddingVectors = dgptService.getBatchEmbeddings(
                request.getUserEmail(),
                request.getTexts(),
                request.getFeatureTag()
            );

            // Convert to unified format
            AIBatchEmbeddingResponse response = new AIBatchEmbeddingResponse();
            response.setEmbeddings(embeddingVectors);
            response.setProviderName("DGPT");
            response.setDimension(embeddingVectors.get(0).size());
            response.setCount(embeddingVectors.size());
            response.setModel(config.getDgptPreferredEmbeddingModel());

            logger.info("DGPTProvider: Successfully obtained {} batch embeddings, dimension: {}",
                embeddingVectors.size(), embeddingVectors.get(0).size());

            return response;

        } catch (Exception e) {
            logger.error("DGPTProvider: Error getting batch embeddings: {}", e.getMessage(), e);
            throw new RuntimeException("DGPT batch embeddings failed: " + e.getMessage(), e);
        }
    }

    @Override
    public int getMaxBatchSize() {
        return 100;  // DGPT supports up to 100 texts per batch request
    }
}
*/
