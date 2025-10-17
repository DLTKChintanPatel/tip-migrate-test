package com.tiptech.dela.config;

import org.springframework.ai.chat.model.ChatModel;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * DelaChatModelProvider - Multi-Provider LLM Gateway
 *
 * Provides unified access to multiple LLM providers (OpenAI, Azure, Anthropic, etc.)
 * supporting customer BYOK (Bring Your Own Key) configuration.
 *
 * This class implements PBI 2491377: BYOK Multi-Provider LLM Configuration
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class DelaChatModelProvider {

    private static final Logger logger = LogManager.getLogger(DelaChatModelProvider.class);

    // Injected via Spring XML configuration
    private ChatModel openAiChatModel;
    private ChatModel azureOpenAiChatModel;
    private ChatModel anthropicChatModel;
    private ChatModel bedrockChatModel;

    private String defaultProvider = "openai";

    /**
     * Get the default configured chat model
     */
    public ChatModel getChatModel() {
        return getChatModel(defaultProvider);
    }

    /**
     * Get a specific chat model by provider name
     *
     * @param provider Provider name: "openai", "azure", "anthropic", "bedrock"
     * @return Configured ChatModel instance
     * @throws IllegalStateException if provider is not configured
     * @throws IllegalArgumentException if provider name is not supported
     */
    public ChatModel getChatModel(String provider) {
        if (provider == null || provider.trim().isEmpty()) {
            provider = defaultProvider;
        }

        switch (provider.toLowerCase()) {
            case "openai":
                if (openAiChatModel == null) {
                    logger.error("OpenAI ChatModel requested but not configured");
                    throw new IllegalStateException("OpenAI ChatModel not configured. Please configure API key in dela.properties");
                }
                logger.debug("Using OpenAI chat model");
                return openAiChatModel;

            case "azure":
            case "azure-openai":
                if (azureOpenAiChatModel == null) {
                    logger.error("Azure OpenAI ChatModel requested but not configured");
                    throw new IllegalStateException("Azure OpenAI ChatModel not configured. Please configure endpoint and API key in dela.properties");
                }
                logger.debug("Using Azure OpenAI chat model");
                return azureOpenAiChatModel;

            case "anthropic":
            case "claude":
                if (anthropicChatModel == null) {
                    logger.error("Anthropic ChatModel requested but not configured");
                    throw new IllegalStateException("Anthropic ChatModel not configured. Please configure API key in dela.properties");
                }
                logger.debug("Using Anthropic chat model");
                return anthropicChatModel;

            case "bedrock":
            case "aws-bedrock":
                if (bedrockChatModel == null) {
                    logger.error("AWS Bedrock ChatModel requested but not configured");
                    throw new IllegalStateException("AWS Bedrock ChatModel not configured. Please configure AWS credentials in dela.properties");
                }
                logger.debug("Using AWS Bedrock chat model");
                return bedrockChatModel;

            default:
                logger.error("Unsupported LLM provider requested: {}", provider);
                throw new IllegalArgumentException("Unsupported LLM provider: " + provider +
                    ". Supported providers: openai, azure, anthropic, bedrock");
        }
    }

    /**
     * Check if a specific provider is configured
     */
    public boolean isProviderConfigured(String provider) {
        try {
            getChatModel(provider);
            return true;
        } catch (IllegalStateException | IllegalArgumentException e) {
            return false;
        }
    }

    /**
     * Get the default provider name
     */
    public String getDefaultProvider() {
        return defaultProvider;
    }

    // Setters for Spring XML configuration

    public void setOpenAiChatModel(ChatModel openAiChatModel) {
        this.openAiChatModel = openAiChatModel;
        logger.info("OpenAI ChatModel configured");
    }

    public void setAzureOpenAiChatModel(ChatModel azureOpenAiChatModel) {
        this.azureOpenAiChatModel = azureOpenAiChatModel;
        logger.info("Azure OpenAI ChatModel configured");
    }

    public void setAnthropicChatModel(ChatModel anthropicChatModel) {
        this.anthropicChatModel = anthropicChatModel;
        logger.info("Anthropic ChatModel configured");
    }

    public void setBedrockChatModel(ChatModel bedrockChatModel) {
        this.bedrockChatModel = bedrockChatModel;
        logger.info("AWS Bedrock ChatModel configured");
    }

    public void setDefaultProvider(String defaultProvider) {
        this.defaultProvider = defaultProvider;
        logger.info("Default LLM provider set to: {}", defaultProvider);
    }
}
