package com.tiptech.dela.provider;

import com.tiptech.dela.model.ai.AIBatchEmbeddingRequest;
import com.tiptech.dela.model.ai.AIBatchEmbeddingResponse;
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
 * @version 2.1.0 - Added batch embedding support for 10-50x performance improvement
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
     * Get embeddings vector from AI provider (single text)
     *
     * @param request Unified embedding request containing text to embed
     * @return Embedding response with vector (dimensions depend on provider)
     * @throws RuntimeException if provider is unavailable or request fails
     */
    AIEmbeddingResponse getEmbeddings(AIEmbeddingRequest request);

    /**
     * Get embeddings vectors from AI provider (multiple texts in batch)
     *
     * PERFORMANCE OPTIMIZATION: Process multiple texts in single API call
     * - Reduces API overhead by 10-50x
     * - Example: 50 chunks = 1 API call instead of 50 calls
     *
     * Provider Batch Limits:
     * - DGPT: 100 texts per request
     * - OpenAI: 2048 texts per request
     * - Azure: 2048 texts per request
     * - AWS Bedrock: 25 texts per request
     *
     * @param request Batch embedding request containing multiple texts
     * @return Batch embedding response with vectors in same order as input
     * @throws RuntimeException if provider is unavailable or request fails
     */
    AIBatchEmbeddingResponse getBatchEmbeddings(AIBatchEmbeddingRequest request);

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
     * Detect and cache embedding dimension by calling the provider API (PHASE 2)
     *
     * This method enables DYNAMIC DIMENSION DETECTION - eliminating the need for
     * hardcoded model-to-dimension mappings. It:
     * 1. Generates a test embedding with "test" string
     * 2. Inspects the actual dimension from API response
     * 3. Caches the result for subsequent calls
     * 4. Works with ANY model, ANY configurable dimension (e.g., OpenAI dimensions param)
     *
     * Benefits:
     * - Zero maintenance: No need to track every new model
     * - Handles configurable dimensions (OpenAI dimensions=256/512/1536)
     * - Self-documenting: Logs show actual detected dimension
     * - Fail-fast: Errors appear during initialization, not production
     *
     * Default implementation: Falls back to getEmbeddingDimension() (legacy)
     * Providers should override this for true dynamic detection.
     *
     * @return Detected embedding dimension (256, 512, 1024, 1536, 3072)
     * @throws RuntimeException if detection fails or dimension unsupported
     */
    default int detectAndCacheEmbeddingDimension() {
        // Default implementation: use existing hardcoded getEmbeddingDimension()
        // Providers can override this for true dynamic detection
        return getEmbeddingDimension();
    }

    /**
     * Get the embedding dimension this provider produces
     *
     * NOTE: This method is being phased out in favor of detectAndCacheEmbeddingDimension()
     * which provides dynamic detection without hardcoded mappings.
     *
     * For providers with dynamic detection, this returns the cached value from
     * detectAndCacheEmbeddingDimension(). For legacy providers, this returns a hardcoded value.
     *
     * @return Embedding dimension (e.g., 256, 512, 1024, 1536, 3072)
     * @deprecated Use detectAndCacheEmbeddingDimension() for new implementations
     */
    int getEmbeddingDimension();

    /**
     * Get the maximum batch size supported by this provider
     *
     * @return Maximum number of texts that can be processed in single batch request
     */
    default int getMaxBatchSize() {
        return 100;  // Conservative default, override in implementation
    }
}
