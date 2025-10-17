package com.tiptech.dela.config;

import com.azure.ai.openai.OpenAIClient;
import com.azure.ai.openai.OpenAIClientBuilder;
import com.azure.core.credential.AzureKeyCredential;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * AzureOpenAiClientFactory - Factory for creating Azure OpenAI Client
 *
 * This factory bean is required for traditional Spring (non-Boot) configuration.
 * It creates and configures the Azure OpenAI client with credentials.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class AzureOpenAiClientFactory {

    private static final Logger logger = LogManager.getLogger(AzureOpenAiClientFactory.class);

    private String endpoint;
    private String apiKey;

    /**
     * Create an Azure OpenAI Client instance
     *
     * @return Configured OpenAIClient
     * @throws IllegalStateException if endpoint or API key are not configured
     */
    public OpenAIClient createClient() {
        if (endpoint == null || endpoint.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI endpoint is not configured");
        }

        if (apiKey == null || apiKey.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI API key is not configured");
        }

        try {
            OpenAIClient client = new OpenAIClientBuilder()
                .endpoint(endpoint)
                .credential(new AzureKeyCredential(apiKey))
                .buildClient();

            logger.info("Azure OpenAI Client created successfully for endpoint: {}", endpoint);
            return client;

        } catch (Exception e) {
            logger.error("Failed to create Azure OpenAI Client", e);
            throw new IllegalStateException("Failed to create Azure OpenAI Client: " + e.getMessage(), e);
        }
    }

    // Setters for Spring XML configuration

    public void setEndpoint(String endpoint) {
        this.endpoint = endpoint;
    }

    public void setApiKey(String apiKey) {
        this.apiKey = apiKey;
    }
}
