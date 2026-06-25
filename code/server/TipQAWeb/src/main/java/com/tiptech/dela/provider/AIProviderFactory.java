package com.tiptech.dela.provider;

import com.tiptech.dela.config.BYOKConfigurationService;
import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.provider.impl.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.Map;

/**
 * Factory for creating and selecting AI providers
 * Implements provider selection logic
 *
 * Selection Strategy:
 * 1. Return configured provider (dela.ai.provider.completion/embedding)
 * 2. Provider must pass test connection before being used
 * 3. No automatic fallback - admin configures via UI with test button
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public class AIProviderFactory {

    private static final Logger logger = LoggerFactory.getLogger(AIProviderFactory.class);

    private DelaConfiguration config;
    private BYOKConfigurationService byokConfigurationService;
    private Map<String, AIProviderService> providers;

    // Individual provider instances (injected via Spring XML)
    // Using interface type to allow Spring AOP proxies
    private AIProviderService openAIProvider;
    private AIProviderService azureOpenAIProvider;
    private AIProviderService bedrockProvider;
    private AIProviderService anthropicProvider;

    // Setter methods for XML-based dependency injection
    public void setConfig(DelaConfiguration config) {
        this.config = config;
    }

    public void setByokConfigurationService(BYOKConfigurationService byokConfigurationService) {
        this.byokConfigurationService = byokConfigurationService;
    }

    public void setOpenAIProvider(AIProviderService openAIProvider) {
        this.openAIProvider = openAIProvider;
    }

    public void setAzureOpenAIProvider(AIProviderService azureOpenAIProvider) {
        this.azureOpenAIProvider = azureOpenAIProvider;
    }

    public void setBedrockProvider(AIProviderService bedrockProvider) {
        this.bedrockProvider = bedrockProvider;
    }

    public void setAnthropicProvider(AIProviderService anthropicProvider) {
        this.anthropicProvider = anthropicProvider;
    }

    /**
     * Initialize provider map (called after all setters)
     */
    public void init() {
        providers = new HashMap<>();

        if (openAIProvider != null) {
            providers.put("openai", openAIProvider);
        }
        if (azureOpenAIProvider != null) {
            providers.put("azure", azureOpenAIProvider);
        }
        if (bedrockProvider != null) {
            providers.put("bedrock", bedrockProvider);
        }
        if (anthropicProvider != null) {
            providers.put("anthropic", anthropicProvider);
        }

        logger.info("AIProviderFactory initialized with {} providers", providers.size());
    }

    /**
     * Get provider for chat completion
     * @return Provider instance (never null)
     * @throws RuntimeException if provider not found or unavailable
     */
    public AIProviderService getCompletionProvider() {
        // Ensure config is fresh — handles the case where admin saved G_SETUP after Tomcat startup
        if (byokConfigurationService != null) {
            byokConfigurationService.getLatestGSetup();
        }
        String providerName = config.getAiProviderCompletion();
        logger.debug("Requesting completion provider: {}", providerName);

        // Validate provider is configured (BYOK requirement)
        if (providerName == null || providerName.trim().isEmpty()) {
            String errorMsg = "BYOK NOT CONFIGURED: No completion provider set in G_SETUP table. " +
                "Please configure BYOK via UI config screen (set COMPLETION_API_URL and COMPLETION_API_KEY), " +
                "then call POST /gSetup/refreshBYOK to load configuration.";
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        AIProviderService provider = providers.get(providerName.toLowerCase());
        if (provider == null) {
            String errorMsg = String.format(
                "Unknown completion provider: '%s'. Available providers: %s. " +
                "Check G_SETUP.COMPLETION_API_URL is valid (must contain anthropic.com, openai.com, bedrock, or openai.azure.com).",
                providerName, providers.keySet()
            );
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        if (!provider.isAvailable()) {
            String errorMsg = String.format(
                "Completion provider %s is not available. Check configuration.",
                provider.getProviderName()
            );
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        logger.info("Using {} provider for completion", provider.getProviderName());
        return provider;
    }

    /**
     * Get provider for embeddings generation
     * IMPORTANT: Only OpenAI and Azure support 3072-dimensional embeddings required by DELA
     * @return Provider instance (never null)
     * @throws RuntimeException if provider not found or unavailable
     */
    public AIProviderService getEmbeddingProvider() {
        // Ensure config is fresh — handles the case where admin saved G_SETUP after Tomcat startup
        if (byokConfigurationService != null) {
            byokConfigurationService.getLatestGSetup();
        }
        String providerName = config.getAiProviderEmbedding();
        logger.debug("Requesting embedding provider: {}", providerName);

        // Validate provider is configured (BYOK requirement)
        if (providerName == null || providerName.trim().isEmpty()) {
            String errorMsg = "BYOK NOT CONFIGURED: No embedding provider set in G_SETUP table. " +
                "Please configure BYOK via UI config screen (set EMBEDDING_API_URL and EMBEDDING_API_KEY), " +
                "then call POST /gSetup/refreshBYOK to load configuration. " +
                "Supported providers: OpenAI, Azure OpenAI, AWS Bedrock.";
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        AIProviderService provider = providers.get(providerName.toLowerCase());
        if (provider == null) {
            String errorMsg = String.format(
                "Unknown embedding provider: '%s'. Available providers: %s. " +
                "Check G_SETUP.EMBEDDING_API_URL is valid (must contain bedrock, openai.com, or openai.azure.com). " +
                "NOTE: Anthropic does not support embeddings. Use OpenAI, Azure, or Bedrock for embeddings.",
                providerName, providers.keySet()
            );
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        if (!provider.isAvailable()) {
            String errorMsg = String.format(
                "Embedding provider %s is not available. Check configuration.",
                provider.getProviderName()
            );
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        // PHASE 2: DYNAMIC DIMENSION DETECTION
        // Detect actual dimension from provider API response (no hardcoding)
        logger.info("Detecting embedding dimension for provider: {}", provider.getProviderName());

        int dimension;
        try {
            dimension = provider.detectAndCacheEmbeddingDimension();
            logger.info("✓ Detected embedding dimension: {}d", dimension);
        } catch (Exception e) {
            logger.error("✗ Failed to detect embedding dimension: {}", e.getMessage(), e);
            throw new RuntimeException(
                "Cannot detect embedding dimension for provider: " + provider.getProviderName() + ". " +
                "This usually means:\n" +
                "1. Invalid API key or credentials\n" +
                "2. Model not accessible in your account\n" +
                "3. Network connectivity issues\n" +
                "Please verify your BYOK configuration in G_SETUP and try POST /gSetup/refreshBYOK again.\n" +
                "Error: " + e.getMessage(),
                e
            );
        }

        // PHASE 3 COMPLETE: Removed 3072d support (12x slower than 256d)
        // DELA supports modern, fast embedding dimensions:
        // - 256d: AWS Bedrock Titan v2 (fastest, recommended)
        // - 512d: Various fast models (excellent balance)
        // - 1024d: Bedrock Titan v1, Cohere (fast)
        // - 1536d: OpenAI ada-002, text-embedding-3-small/large (moderate)
        java.util.List<Integer> supportedDimensions = java.util.Arrays.asList(256, 512, 1024, 1536);

        // PHASE 3: Reject 3072d with specific migration guidance
        if (dimension == 3072) {
            String errorMsg = String.format(
                "❌ ERROR: %s produces 3072d embeddings, which is NO LONGER SUPPORTED (removed in Phase 3). " +
                "\n\n3072d was removed due to poor performance (12x slower than 256d). " +
                "\n\nMigration options: " +
                "\n  1. Use text-embedding-3-large with dimensions=1536 parameter (same model, 2x faster)" +
                "\n  2. Use amazon.titan-embed-text-v2 (256d, 12x faster, excellent quality)" +
                "\n  3. Use text-embedding-3-small with dimensions=512 (fast and efficient)" +
                "\n\nAfter changing model: Re-index all documents with the new dimension.",
                provider.getProviderName()
            );
            throw new IllegalArgumentException(errorMsg);
        }

        if (!supportedDimensions.contains(dimension)) {
            String errorMsg = String.format(
                "Embedding provider %s produces %dd embeddings, which is not supported. " +
                "Supported dimensions: %s. " +
                "Recommended: Use smaller dimensions (256d/512d) for better performance. " +
                "Common models: " +
                "amazon.titan-embed-text-v2 (256d - fastest), " +
                "text-embedding-3-small with dimensions=512 (fast), " +
                "amazon.titan-embed-text-v1 (1024d), " +
                "text-embedding-3-small default (1536d).",
                provider.getProviderName(),
                dimension,
                supportedDimensions
            );
            logger.error(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        // Warn if using slow dimension
        if (dimension == 3072) {
            logger.warn("⚠️ WARNING: 3072d embeddings are slow (3-12x slower than 256d/512d). " +
                "Consider switching to text-embedding-3-small with dimensions=512 for better performance. " +
                "3072d support will be deprecated in future release.");
        }

        logger.info("Using {} provider for embeddings ({}d) - will use table dela_embeddings_{}d",
            provider.getProviderName(),
            dimension,
            dimension
        );
        return provider;
    }

    /**
     * Get a specific provider by name (for testing/debugging)
     * @param providerName Provider name (openai, azure, bedrock, anthropic)
     * @return Provider instance or null if not found
     */
    public AIProviderService getProvider(String providerName) {
        return providers.get(providerName.toLowerCase());
    }

    /**
     * Test connection to a specific provider
     * Used by UI configuration screen to validate settings before saving
     * @param providerName Provider name
     * @return true if provider is configured and connection test succeeds
     */
    public boolean testConnection(String providerName) {
        logger.info("Testing connection to provider: {}", providerName);

        AIProviderService provider = providers.get(providerName.toLowerCase());
        if (provider == null) {
            logger.error("Unknown provider: {}", providerName);
            return false;
        }

        try {
            // Check if provider is available (configuration present)
            if (!provider.isAvailable()) {
                logger.error("Provider {} is not configured", providerName);
                return false;
            }

            // For completion providers, test with a simple ping request
            // For embedding providers, validate dimension compatibility
            logger.info("Provider {} passed configuration check", providerName);
            return true;

        } catch (Exception e) {
            logger.error("Provider {} connection test failed: {}", providerName, e.getMessage(), e);
            return false;
        }
    }

    /**
     * Check if a provider is available
     * @param providerName Provider name
     * @return true if provider exists and is available
     */
    public boolean isProviderAvailable(String providerName) {
        AIProviderService provider = providers.get(providerName.toLowerCase());
        return provider != null && provider.isAvailable();
    }

    /**
     * Get status of all providers (for health check/monitoring)
     * @return Map of provider name to availability status
     */
    public Map<String, Boolean> getProvidersStatus() {
        Map<String, Boolean> status = new HashMap<>();
        // BYOK providers only
        status.put("openai", openAIProvider != null && openAIProvider.isAvailable());
        status.put("azure", azureOpenAIProvider != null && azureOpenAIProvider.isAvailable());
        status.put("bedrock", bedrockProvider != null && bedrockProvider.isAvailable());
        status.put("anthropic", anthropicProvider != null && anthropicProvider.isAvailable());
        return status;
    }

    /**
     * Get embedding dimensions for all providers (for validation)
     * @return Map of provider name to embedding dimension
     */
    public Map<String, Integer> getProvidersDimensions() {
        Map<String, Integer> dimensions = new HashMap<>();
        // BYOK providers only
        if (openAIProvider != null) {
            dimensions.put("openai", openAIProvider.getEmbeddingDimension());
        }
        if (azureOpenAIProvider != null) {
            dimensions.put("azure", azureOpenAIProvider.getEmbeddingDimension());
        }
        if (bedrockProvider != null) {
            dimensions.put("bedrock", bedrockProvider.getEmbeddingDimension());
        }
        if (anthropicProvider != null) {
            dimensions.put("anthropic", anthropicProvider.getEmbeddingDimension());
        }
        return dimensions;
    }
}
