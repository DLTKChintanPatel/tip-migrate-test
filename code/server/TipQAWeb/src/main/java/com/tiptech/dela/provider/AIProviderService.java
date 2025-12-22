package com.tiptech.dela.provider;

import com.tiptech.dela.model.ai.AICompletionRequest;
import com.tiptech.dela.model.ai.AICompletionResponse;
import com.tiptech.dela.model.ai.AIEmbeddingRequest;
import com.tiptech.dela.model.ai.AIEmbeddingResponse;

/**
 * Common interface for all AI provider implementations
 * Supports multiple providers: DGPT, OpenAI, Azure OpenAI, AWS Bedrock, Anthropic
 *
 * Design Pattern: Strategy Pattern
 * - Each provider implements this interface independently
 * - AIProviderFactory selects the appropriate provider at runtime
 * - Enables zero-breaking-changes deployment (DGPTService remains unchanged)
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 * @since 2025-12-16
 */
public interface AIProviderService {

    /**
     * Get chat completion from AI provider
     *
     * @param request Unified completion request containing messages, parameters, and session info
     * @return Completion response with generated text, usage stats, and metadata
     * @throws RuntimeException if provider is unavailable or request fails
     */
    AICompletionResponse getCompletion(AICompletionRequest request);

    /**
     * Get embeddings vector from AI provider
     *
     * @param request Unified embedding request containing text to embed
     * @return Embedding response with vector (dimensions depend on provider)
     * @throws RuntimeException if provider is unavailable or request fails
     */
    AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request);

    /**
     * Check if this provider is currently available and properly configured
     *
     * @return true if provider can handle requests, false otherwise
     */
    boolean isAvailable();

    /**
     * Get the name of this provider
     *
     * @return Provider name (e.g., "DGPT", "OpenAI", "Azure", "Bedrock", "Anthropic")
     */
    String getProviderName();

    /**
     * Get the deployment type of this provider
     *
     * @return Deployment type: MANAGED (Deltek-managed like DGPT) or BYOK (User-managed)
     */
    ProviderType getProviderType();

    /**
     * Get the embedding dimension this provider produces
     * IMPORTANT: DELA requires 3072 dimensions (text-embedding-3-large)
     *
     * @return Embedding dimension (e.g., 3072 for OpenAI/DGPT, 1024 for Bedrock)
     */
    int getEmbeddingDimension();
}
