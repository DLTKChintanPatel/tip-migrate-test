package com.tiptech.dela.config;

import com.tiptech.tipqadatamodel.domain.GSetup;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Base64;

/**
 * G_SETUP to DelaConfiguration Mapper
 *
 * Maps BYOK configuration from G_SETUP table to DelaConfiguration bean.
 *
 * G_SETUP Column Mapping:
 * ┌─────────────────────────────────┬──────────────────────────────────┐
 * │ G_SETUP Column                  │ DelaConfiguration Field          │
 * ├─────────────────────────────────┼──────────────────────────────────┤
 * │ COMPLETION_API_URL              │ anthropicApiKey (extract from)   │
 * │ COMPLETION_API_KEY              │ anthropicApiKey (JWT token)      │
 * │ EMBEDDING_API_URL               │ bedrockBearerToken (extract)     │
 * │ EMBEDDING_API_KEY               │ bedrockBearerToken (Base64)      │
 * │ AI_AGENT_COMPLETION_MODEL       │ anthropicModelCompletion         │
 * │ AI_AGENT_EMBEDDING_MODEL        │ bedrockModelCompletion           │
 * │ AI_AGENT_MAX_TOKENS             │ anthropicMaxTokens               │
 * │ ENABLE_AI_AGENT                 │ anthropicEnabled / bedrockEnabled│
 * └─────────────────────────────────┴──────────────────────────────────┘
 *
 * Provider Detection Logic:
 * - Anthropic: COMPLETION_API_URL contains "anthropic.com"
 * - Bedrock: EMBEDDING_API_URL contains "bedrock" or "amazonaws.com"
 * - OpenAI: COMPLETION_API_URL contains "openai.com"
 * - Azure: COMPLETION_API_URL contains "openai.azure.com"
 *
 * @author Ramesh Kumar S
 * @version 1.0.0
 */
public class GSetupConfigMapper {

    private static final Logger logger = LoggerFactory.getLogger(GSetupConfigMapper.class);

    /**
     * Map G_SETUP record to DelaConfiguration
     *
     * @param gSetup G_SETUP record from database
     * @param config DelaConfiguration bean to populate
     */
    public static void mapGSetupToDelaConfiguration(GSetup gSetup, DelaConfiguration config) {
        if (gSetup == null || config == null) {
            logger.warn("GSetupConfigMapper: Null input - gSetup={}, config={}", gSetup, config);
            return;
        }

        logger.info("GSetupConfigMapper: Mapping G_SETUP SN={} to DelaConfiguration",
            gSetup.getGsetupSn());

        // ============== DIAGNOSTIC LOGGING - CRITICAL DEBUG INFO ==============
        logger.info("🔍 DEBUG: G_SETUP Field Values from Database:");
        logger.info("  - GSETUP_SN: {}", gSetup.getGsetupSn());
        logger.info("  - MENU_HEADING: {}", gSetup.getMenuHeading());
        logger.info("  - ENABLE_AI_AGENT: {}", gSetup.getEnableAIAgent());
        logger.info("  - COMPLETION_API_URL: '{}'", gSetup.getCompletionApiUrl());
        logger.info("  - COMPLETION_API_KEY: {}", maskKey(gSetup.getCompletionApiKey()));
        logger.info("  - EMBEDDING_API_URL: '{}'", gSetup.getEmbeddingApiUrl());  // ← CRITICAL
        logger.info("  - EMBEDDING_API_KEY: {}", maskKey(gSetup.getEmbeddingApiKey()));
        logger.info("  - AI_AGENT_COMPLETION_MODEL: {}", gSetup.getAiAgentCompletionModel());
        logger.info("  - AI_AGENT_EMBEDDING_MODEL: {}", gSetup.getAiAgentEmbeddingModel());
        logger.info("  - AI_AGENT_EMBEDDING_DEPLOYMENT: {}", gSetup.getAiAgentEmbeddingDeployment());
        // ======================================================================

        // Check if AI Agent is enabled
        /*boolean aiEnabled = "T".equalsIgnoreCase(gSetup.getEnableAIAgent());
        if (!aiEnabled) {
            logger.warn("GSetupConfigMapper: AI Agent disabled in G_SETUP (ENABLE_AI_AGENT != 'T')");
            disableAllProviders(config);
            return;
        }*/

        // Extract URLs
        String completionApiUrl = gSetup.getCompletionApiUrl();
        String embeddingApiUrl = gSetup.getEmbeddingApiUrl();
        String completionApiKey = gSetup.getCompletionApiKey();
        String embeddingApiKey = gSetup.getEmbeddingApiKey();

        // ============== DIAGNOSTIC LOGGING - URL EXTRACTION ==============
        logger.info("🔍 DEBUG: Extracted URL Values:");
        logger.info("  - completionApiUrl: '{}'", completionApiUrl);
        logger.info("  - embeddingApiUrl: '{}'", embeddingApiUrl);
        logger.info("  - completionApiUrl == null: {}", completionApiUrl == null);
        logger.info("  - embeddingApiUrl == null: {}", embeddingApiUrl == null);
        if (completionApiUrl != null) {
            logger.info("  - completionApiUrl.isEmpty(): {}", completionApiUrl.isEmpty());
            logger.info("  - completionApiUrl.length(): {}", completionApiUrl.length());
        }
        if (embeddingApiUrl != null) {
            logger.info("  - embeddingApiUrl.isEmpty(): {}", embeddingApiUrl.isEmpty());
            logger.info("  - embeddingApiUrl.length(): {}", embeddingApiUrl.length());
        }
        // ================================================================

        // Validate required fields
        if (isNullOrEmpty(completionApiUrl) || isNullOrEmpty(completionApiKey)) {
            logger.error("GSetupConfigMapper: Missing required completion config - URL={}, Key={}",
                maskUrl(completionApiUrl), maskKey(completionApiKey));
            disableAllProviders(config);
            return;
        }

        // Detect provider type from URL patterns (INDEPENDENT detection for mix-and-match BYOK)
        ProviderDetectionResult completionProvider = detectProvider(completionApiUrl, "completion");
        ProviderDetectionResult embeddingProvider = detectProvider(embeddingApiUrl, "embedding");

        logger.info("GSetupConfigMapper: Detected providers - Completion: {}, Embedding: {}",
            completionProvider.providerName, embeddingProvider.providerName);

        // Validate completion provider
        if ("unknown".equals(completionProvider.providerName)) {
            logger.error("GSetupConfigMapper: Unknown completion provider from URL: {}", maskUrl(completionApiUrl));
            disableAllProviders(config);
            return;
        }

        // Set provider selection in config (CRITICAL: enables mix-and-match)
        config.setAiProviderCompletion(completionProvider.providerName);
        logger.info("✅ Set completion provider: {}", completionProvider.providerName);

        // ============== DIAGNOSTIC LOGGING - EMBEDDING PROVIDER DECISION ==============
        logger.info("🔍 DEBUG: Embedding Provider Selection:");
        logger.info("  - embeddingProvider.providerName: '{}'", embeddingProvider.providerName);
        logger.info("  - embeddingProvider.providerName == 'unknown': {}", "unknown".equals(embeddingProvider.providerName));
        logger.info("  - isNullOrEmpty(embeddingApiUrl): {}", isNullOrEmpty(embeddingApiUrl));
        logger.info("  - Condition result: {}", (!"unknown".equals(embeddingProvider.providerName) && !isNullOrEmpty(embeddingApiUrl)));
        // ============================================================================

        if (!"unknown".equals(embeddingProvider.providerName) && !isNullOrEmpty(embeddingApiUrl)) {
            config.setAiProviderEmbedding(embeddingProvider.providerName);
            logger.info("✅ Set embedding provider: {}", embeddingProvider.providerName);
        } else {
            logger.error("❌ SKIPPED setting embedding provider - Condition FAILED!");
            logger.error("   Reason: providerName='{}', embeddingApiUrl='{}'",
                embeddingProvider.providerName,
                embeddingApiUrl == null ? "NULL" : (embeddingApiUrl.isEmpty() ? "EMPTY" : embeddingApiUrl));
        }

        // Map completion provider settings
        switch (completionProvider.providerName.toLowerCase()) {
            case "anthropic":
                mapAnthropicProvider(gSetup, config, completionApiKey);
                break;
            case "bedrock":
                mapBedrockCompletionProvider(gSetup, config, completionApiKey);
                break;
            case "openai":
                mapOpenAICompletionProvider(gSetup, config, completionApiKey);
                break;
            case "azure":
                mapAzureCompletionProvider(gSetup, config, completionApiUrl, completionApiKey);
                break;
        }

        // Map embedding provider settings (INDEPENDENT from completion)
        if (!"unknown".equals(embeddingProvider.providerName) && !isNullOrEmpty(embeddingApiUrl)) {
            switch (embeddingProvider.providerName.toLowerCase()) {
                case "bedrock":
                    mapBedrockEmbeddingProvider(gSetup, config, embeddingApiUrl, embeddingApiKey);
                    break;
                case "openai":
                    mapOpenAIEmbeddingProvider(gSetup, config, embeddingApiKey);
                    break;
                case "azure":
                    mapAzureEmbeddingProvider(gSetup, config, embeddingApiUrl, embeddingApiKey);
                    break;
            }
        }

        // Map common settings
        if (gSetup.getAiAgentMaxTokens() != null) {
            config.setAnthropicMaxTokens(gSetup.getAiAgentMaxTokens());
            config.setBedrockMaxTokens(gSetup.getAiAgentMaxTokens());
            config.setOpenaiMaxTokens(gSetup.getAiAgentMaxTokens());
            config.setAzureMaxTokens(gSetup.getAiAgentMaxTokens());
        }

        logger.info("GSetupConfigMapper: Mapping completed successfully");
    }

    /**
     * Map Anthropic provider configuration
     */
    private static void mapAnthropicProvider(GSetup gSetup, DelaConfiguration config, String apiKey) {
        logger.info("GSetupConfigMapper: Configuring Anthropic provider");

        config.setAnthropicEnabled(true);
        config.setAnthropicApiKey(decodeApiKey(apiKey));

        // Model from AI_AGENT_COMPLETION_MODEL
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            config.setAnthropicModelCompletion(gSetup.getAiAgentCompletionModel());
        }

        // NOTE: DO NOT disable other providers - mix-and-match is supported!
        // (e.g., Anthropic for completion + Bedrock for embedding)

        logger.info("GSetupConfigMapper: Anthropic configured - Model: {}, MaxTokens: {}",
            config.getAnthropicModelCompletion(), config.getAnthropicMaxTokens());
    }

    /**
     * Map Bedrock provider configuration (LEGACY - use mix-and-match methods instead)
     */
    private static void mapBedrockProvider(GSetup gSetup, DelaConfiguration config,
                                            String completionKey, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring Bedrock provider");

        config.setBedrockEnabled(true);

        // Bedrock uses Bearer token authentication
        // EMBEDDING_API_KEY contains the Base64-encoded bearer token
        if (!isNullOrEmpty(embeddingKey)) {
            config.setBedrockBearerToken(decodeBedrockToken(embeddingKey));
        }

        // Extract region from embedding URL
        // Format: https://bedrock-runtime.{region}.amazonaws.com/...
        String embeddingUrl = gSetup.getEmbeddingApiUrl();
        if (!isNullOrEmpty(embeddingUrl)) {
            String region = extractBedrockRegion(embeddingUrl);
            if (region != null) {
                config.setBedrockRegion(region);
            }
        }

        // Model from AI_AGENT_COMPLETION_MODEL (for completion) - normalize to full Bedrock ID
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            String completionModel = gSetup.getAiAgentCompletionModel();
            String normalizedModelId = normalizeBedrockModelId(completionModel);
            config.setBedrockModelCompletion(normalizedModelId);
            logger.info("GSetupConfigMapper: Normalized Bedrock completion model: {} → {}", completionModel, normalizedModelId);
        }

        // NOTE: DO NOT disable other providers - mix-and-match is supported!

        logger.info("GSetupConfigMapper: Bedrock configured - Region: {}, CompletionModel: {}",
            config.getBedrockRegion(), config.getBedrockModelCompletion());
    }

    /**
     * Map OpenAI provider configuration
     */
    private static void mapOpenAIProvider(GSetup gSetup, DelaConfiguration config,
                                          String completionKey, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring OpenAI provider");

        config.setOpenaiEnabled(true);
        config.setOpenaiApiKey(decodeApiKey(completionKey));
        config.setOpenaiEndpoint(gSetup.getCompletionApiUrl());

        // Models
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            config.setOpenaiModelCompletion(gSetup.getAiAgentCompletionModel());
        }
        if (!isNullOrEmpty(gSetup.getAiAgentEmbeddingModel())) {
            config.setOpenaiModelEmbedding(gSetup.getAiAgentEmbeddingModel());
        }

        // NOTE: DO NOT disable other providers - mix-and-match is supported!

        logger.info("GSetupConfigMapper: OpenAI configured - CompletionModel: {}, EmbeddingModel: {}",
            config.getOpenaiModelCompletion(), config.getOpenaiModelEmbedding());
    }

    /**
     * Map Azure OpenAI provider configuration
     */
    private static void mapAzureProvider(GSetup gSetup, DelaConfiguration config,
                                         String completionUrl, String completionKey, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring Azure OpenAI provider");

        config.setAzureEnabled(true);
        config.setAzureApiKey(decodeApiKey(completionKey));

        // Extract base endpoint from completion URL
        // Format: https://{resource}.openai.azure.com/openai/deployments/{deployment}/...
        String baseEndpoint = extractAzureBaseEndpoint(completionUrl);
        if (baseEndpoint != null) {
            config.setAzureEndpoint(baseEndpoint);
        }

        // Extract deployment names from models
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            config.setAzureDeploymentCompletion(gSetup.getAiAgentCompletionModel());
        }
        if (!isNullOrEmpty(gSetup.getAiAgentEmbeddingModel())) {
            config.setAzureDeploymentEmbedding(gSetup.getAiAgentEmbeddingModel());
        }

        // NOTE: DO NOT disable other providers - mix-and-match is supported!

        logger.info("GSetupConfigMapper: Azure configured - Endpoint: {}, Completion: {}, Embedding: {}",
            maskUrl(config.getAzureEndpoint()),
            config.getAzureDeploymentCompletion(),
            config.getAzureDeploymentEmbedding());
    }

    /**
     * Disable all BYOK providers
     */
    private static void disableAllProviders(DelaConfiguration config) {
        config.setAnthropicEnabled(false);
        config.setBedrockEnabled(false);
        config.setOpenaiEnabled(false);
        config.setAzureEnabled(false);
        logger.info("GSetupConfigMapper: All BYOK providers disabled");
    }

    // ============================================================================
    // BYOK MIX-AND-MATCH: Independent Provider Configuration Methods
    // These methods configure completion and embedding providers INDEPENDENTLY
    // to support mix-and-match (e.g., Bedrock embedding + Anthropic completion)
    // ============================================================================

    /**
     * Configure Bedrock for completion only
     */
    private static void mapBedrockCompletionProvider(GSetup gSetup, DelaConfiguration config, String completionKey) {
        logger.info("GSetupConfigMapper: Configuring Bedrock for COMPLETION");
        config.setBedrockEnabled(true);

        // Bedrock completion uses Bearer token
        if (!isNullOrEmpty(completionKey)) {
            config.setBedrockBearerToken(decodeBedrockToken(completionKey));
        }

        // Completion model - normalize to full Bedrock model ID
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            String completionModel = gSetup.getAiAgentCompletionModel();
            String normalizedModelId = normalizeBedrockModelId(completionModel);
            config.setBedrockModelCompletion(normalizedModelId);
            logger.info("GSetupConfigMapper: Bedrock completion model: {} → {}", completionModel, normalizedModelId);
        }

        logger.info("GSetupConfigMapper: Bedrock completion configured - Model: {}",
            config.getBedrockModelCompletion());
    }

    /**
     * Configure Bedrock for embedding only
     */
    private static void mapBedrockEmbeddingProvider(GSetup gSetup, DelaConfiguration config,
                                                     String embeddingUrl, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring Bedrock for EMBEDDING");
        config.setBedrockEnabled(true);

        // Bedrock embedding uses Bearer token
        if (!isNullOrEmpty(embeddingKey)) {
            config.setBedrockBearerToken(decodeBedrockToken(embeddingKey));
        }

        // Extract region from URL
        if (!isNullOrEmpty(embeddingUrl)) {
            String region = extractBedrockRegion(embeddingUrl);
            if (region != null) {
                config.setBedrockRegion(region);
            }
        }

        // Map embedding model from G_SETUP (not hardcoded!)
        String embeddingDeployment = gSetup.getAiAgentEmbeddingDeployment();
        String embeddingModel = gSetup.getAiAgentEmbeddingModel();  // Different field - for comparison

        logger.info("🔍 CRITICAL DEBUG: Bedrock Embedding Model Mapping:");
        logger.info("  - GSETUP_SN: {}", gSetup.getGsetupSn());
        logger.info("  - getAiAgentEmbeddingDeployment(): '{}'", embeddingDeployment);
        logger.info("  - getAiAgentEmbeddingModel(): '{}'", embeddingModel);
        logger.info("  - embeddingDeployment == null: {}", embeddingDeployment == null);
        if (embeddingDeployment != null) {
            logger.info("  - embeddingDeployment.isEmpty(): {}", embeddingDeployment.isEmpty());
            logger.info("  - embeddingDeployment.length(): {}", embeddingDeployment.length());
        }

        //if (!isNullOrEmpty(embeddingDeployment)) {
        if (!isNullOrEmpty(embeddingModel)) {
            // Normalize to full Bedrock model ID format
            String normalizedModelId = normalizeBedrockModelId(embeddingModel);
            config.setBedrockModelEmbedding(normalizedModelId);
            logger.info("✅ GSetupConfigMapper: Set Bedrock embedding model: {} → {}", embeddingModel, normalizedModelId);
        } else {
            logger.error("❌ GSetupConfigMapper: AI_AGENT_EMBEDDING_MODEL is NULL or EMPTY!");
            logger.error("  → Database Query: SELECT AI_AGENT_EMBEDDING_MODEL FROM GE_SETUP WHERE GSETUP_SN = {}", gSetup.getGsetupSn());
            logger.error("  → Check if column exists: SELECT * FROM ALL_TAB_COLUMNS WHERE TABLE_NAME='GE_SETUP' AND COLUMN_NAME LIKE '%EMBEDDING%'");
            logger.error("  → Indexing WILL FAIL without embedding model!");
            logger.error("  → Try refreshing BYOK config: POST /gSetup/refreshBYOK");
        }

        logger.info("GSetupConfigMapper: Bedrock embedding configured - Region: {}, Model: {}",
            config.getBedrockRegion(), config.getBedrockModelEmbedding());
    }

    /**
     * Configure OpenAI for completion only
     */
    private static void mapOpenAICompletionProvider(GSetup gSetup, DelaConfiguration config, String completionKey) {
        logger.info("GSetupConfigMapper: Configuring OpenAI for COMPLETION");
        config.setOpenaiEnabled(true);
        config.setOpenaiApiKey(decodeApiKey(completionKey));
        config.setOpenaiEndpoint(gSetup.getCompletionApiUrl());

        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            config.setOpenaiModelCompletion(gSetup.getAiAgentCompletionModel());
        }

        logger.info("GSetupConfigMapper: OpenAI completion configured - Model: {}",
            config.getOpenaiModelCompletion());
    }

    /**
     * Configure OpenAI for embedding only
     */
    private static void mapOpenAIEmbeddingProvider(GSetup gSetup, DelaConfiguration config, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring OpenAI for EMBEDDING");
        config.setOpenaiEnabled(true);
        config.setOpenaiApiKey(decodeApiKey(embeddingKey));

        if (!isNullOrEmpty(gSetup.getAiAgentEmbeddingModel())) {
            config.setOpenaiModelEmbedding(gSetup.getAiAgentEmbeddingModel());
        }

        logger.info("GSetupConfigMapper: OpenAI embedding configured - Model: {}",
            config.getOpenaiModelEmbedding());
    }

    /**
     * Configure Azure for completion only
     */
    private static void mapAzureCompletionProvider(GSetup gSetup, DelaConfiguration config,
                                                    String completionUrl, String completionKey) {
        logger.info("GSetupConfigMapper: Configuring Azure OpenAI for COMPLETION");
        config.setAzureEnabled(true);
        config.setAzureApiKey(decodeApiKey(completionKey));

        // Extract base endpoint
        String baseEndpoint = extractAzureBaseEndpoint(completionUrl);
        if (baseEndpoint != null) {
            config.setAzureEndpoint(baseEndpoint);
        }

        // Completion deployment
        if (!isNullOrEmpty(gSetup.getAiAgentCompletionModel())) {
            config.setAzureDeploymentCompletion(gSetup.getAiAgentCompletionModel());
        }

        logger.info("GSetupConfigMapper: Azure completion configured - Deployment: {}",
            config.getAzureDeploymentCompletion());
    }

    /**
     * Configure Azure for embedding only
     */
    private static void mapAzureEmbeddingProvider(GSetup gSetup, DelaConfiguration config,
                                                   String embeddingUrl, String embeddingKey) {
        logger.info("GSetupConfigMapper: Configuring Azure OpenAI for EMBEDDING");
        config.setAzureEnabled(true);
        config.setAzureApiKey(decodeApiKey(embeddingKey));

        // Extract base endpoint
        String baseEndpoint = extractAzureBaseEndpoint(embeddingUrl);
        if (baseEndpoint != null) {
            config.setAzureEndpoint(baseEndpoint);
        }

        // Embedding deployment
        if (!isNullOrEmpty(gSetup.getAiAgentEmbeddingModel())) {
            config.setAzureDeploymentEmbedding(gSetup.getAiAgentEmbeddingModel());
        }

        logger.info("GSetupConfigMapper: Azure embedding configured - Deployment: {}",
            config.getAzureDeploymentEmbedding());
    }

    /**
     * Detect provider from API URL
     */
    private static ProviderDetectionResult detectProvider(String url, String type) {
        if (isNullOrEmpty(url)) {
            return new ProviderDetectionResult("unknown", "URL not set");
        }

        String lowerUrl = url.toLowerCase();

        if (lowerUrl.contains("anthropic.com")) {
            return new ProviderDetectionResult("anthropic", "Detected from anthropic.com domain");
        } else if (lowerUrl.contains("bedrock") || lowerUrl.contains("amazonaws.com")) {
            return new ProviderDetectionResult("bedrock", "Detected from AWS domain");
        } else if (lowerUrl.contains("openai.azure.com")) {
            return new ProviderDetectionResult("azure", "Detected from Azure OpenAI domain");
        } else if (lowerUrl.contains("openai.com")) {
            return new ProviderDetectionResult("openai", "Detected from OpenAI domain");
        } else {
            return new ProviderDetectionResult("unknown", "Could not detect provider from URL");
        }
    }

    /**
     * Extract AWS region from Bedrock URL
     * Format: https://bedrock-runtime.{region}.amazonaws.com/...
     */
    private static String extractBedrockRegion(String url) {
        if (isNullOrEmpty(url)) {
            return null;
        }
        try {
            // Pattern: bedrock-runtime.{region}.amazonaws.com
            if (url.contains("bedrock-runtime.") && url.contains(".amazonaws.com")) {
                int start = url.indexOf("bedrock-runtime.") + "bedrock-runtime.".length();
                int end = url.indexOf(".amazonaws.com", start);
                if (start > 0 && end > start) {
                    return url.substring(start, end);
                }
            }
        } catch (Exception e) {
            logger.warn("GSetupConfigMapper: Failed to extract region from URL: {}", url, e);
        }
        return "us-east-1"; // Default fallback
    }

    /**
     * Extract Azure base endpoint from completion URL
     * Format: https://{resource}.openai.azure.com/openai/deployments/{deployment}/...
     * Return: https://{resource}.openai.azure.com
     */
    private static String extractAzureBaseEndpoint(String url) {
        if (isNullOrEmpty(url)) {
            return null;
        }
        try {
            java.net.URL parsedUrl = new java.net.URL(url);
            return parsedUrl.getProtocol() + "://" + parsedUrl.getHost();
        } catch (Exception e) {
            logger.warn("GSetupConfigMapper: Failed to extract Azure endpoint from URL: {}", url, e);
            return null;
        }
    }

    /**
     * Decode API key (handles Base64 encoding if present)
     */
    private static String decodeApiKey(String encodedKey) {
        if (isNullOrEmpty(encodedKey)) {
            return null;
        }

        // Check if it's a JWT token (starts with "eyJ")
        if (encodedKey.startsWith("eyJ")) {
            return encodedKey; // Already decoded JWT
        }

        // Check if it's Base64-encoded (starts with "ABSKQm" prefix from G_SETUP example)
        if (encodedKey.startsWith("ABSKQ")) {
            try {
                // Remove "ABSKQ" prefix and decode
                String base64Part = encodedKey.substring(5);
                byte[] decoded = Base64.getDecoder().decode(base64Part);
                return new String(decoded);
            } catch (Exception e) {
                logger.warn("GSetupConfigMapper: Failed to decode API key, using as-is", e);
                return encodedKey;
            }
        }

        // Return as-is
        return encodedKey;
    }

    /**
     * Decode Bedrock bearer token from Base64
     */
    private static String decodeBedrockToken(String encodedToken) {
        if (isNullOrEmpty(encodedToken)) {
            return null;
        }

        // Bedrock token is Base64-encoded with "ABSKQ" prefix
        if (encodedToken.startsWith("ABSKQ")) {
            try {
                String base64Part = encodedToken.substring(5);
                byte[] decoded = Base64.getDecoder().decode(base64Part);
                return new String(decoded);
            } catch (Exception e) {
                logger.warn("GSetupConfigMapper: Failed to decode Bedrock token, using as-is", e);
                return encodedToken;
            }
        }

        return encodedToken;
    }

    /**
     * Normalize Bedrock model ID to full ARN format
     *
     * Bedrock requires full model IDs like:
     * - amazon.titan-embed-text-v2:0 (NOT titan-embed-text-v2)
     * - anthropic.claude-3-5-sonnet-20240620-v1:0 (NOT claude-3-5-sonnet)
     *
     * @param modelId Short or full model ID
     * @return Full Bedrock model ID
     */
    private static String normalizeBedrockModelId(String modelId) {
        if (isNullOrEmpty(modelId)) {
            return modelId;
        }

        // Already in full format (contains vendor prefix and version)
        if (modelId.contains(".") && modelId.contains(":")) {
            return modelId;
        }

        // Normalize common short names to full Bedrock IDs
        switch (modelId.toLowerCase().trim()) {
            // Titan Embedding Models
            case "titan-embed-text-v2":
            case "amazon.titan-embed-text-v2":
                return "amazon.titan-embed-text-v2:0";

            case "titan-embed-text-v1":
            case "amazon.titan-embed-text-v1":
                return "amazon.titan-embed-text-v1";

            // Titan Multimodal Embedding
            case "titan-embed-image-v1":
            case "amazon.titan-embed-image-v1":
                return "amazon.titan-embed-image-v1";

            // Claude Completion Models (for reference)
            case "claude-3-5-sonnet":
            case "claude-3-5-sonnet-20240620":
                return "anthropic.claude-3-5-sonnet-20240620-v1:0";

            case "claude-3-sonnet":
            case "claude-3-sonnet-20240229":
                return "anthropic.claude-3-sonnet-20240229-v1:0";

            case "claude-3-opus":
            case "claude-3-opus-20240229":
                return "anthropic.claude-3-opus-20240229-v1:0";

            case "claude-3-haiku":
            case "claude-3-haiku-20240307":
                return "anthropic.claude-3-haiku-20240307-v1:0";

            // If already has vendor prefix but no version, add :0
            default:
                if (modelId.startsWith("amazon.") || modelId.startsWith("anthropic.") ||
                    modelId.startsWith("cohere.") || modelId.startsWith("meta.")) {
                    // Has vendor prefix but missing version
                    if (!modelId.contains(":")) {
                        return modelId + ":0";
                    }
                }

                // Unknown format - return as-is and let API validation fail with clear error
                logger.warn("GSetupConfigMapper: Unknown Bedrock model format: '{}'. " +
                    "Please use full Bedrock model ID (e.g., amazon.titan-embed-text-v2:0)", modelId);
                return modelId;
        }
    }

    /**
     * Check if string is null or empty
     */
    private static boolean isNullOrEmpty(String str) {
        return str == null || str.trim().isEmpty();
    }

    /**
     * Mask URL for logging
     */
    private static String maskUrl(String url) {
        if (isNullOrEmpty(url)) {
            return "NOT_SET";
        }
        try {
            java.net.URL parsedUrl = new java.net.URL(url);
            return parsedUrl.getProtocol() + "://" + parsedUrl.getHost() + "/***";
        } catch (Exception e) {
            return "INVALID_URL";
        }
    }

    /**
     * Mask API key for logging
     */
    private static String maskKey(String key) {
        if (isNullOrEmpty(key)) {
            return "NOT_SET";
        }
        if (key.length() <= 8) {
            return "***";
        }
        return key.substring(0, 4) + "***" + key.substring(key.length() - 4);
    }

    /**
     * Provider detection result
     */
    private static class ProviderDetectionResult {
        final String providerName;
        final String reason;

        ProviderDetectionResult(String providerName, String reason) {
            this.providerName = providerName;
            this.reason = reason;
        }
    }
}
