package com.tip.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;

/**
 * Configuration properties for Azure OpenAI service
 * with validation to ensure proper configuration at startup
 */
@Component
@ConfigurationProperties(prefix = "ai.azure")
@Validated
public class AzureOpenAiConfigurationProperties {

    @NotBlank(message = "Azure OpenAI API key is required")
    private String key;

    @NotBlank(message = "Azure OpenAI endpoint is required")
    @Pattern(regexp = "https://.*\\.openai\\.azure\\.com/?", message = "Endpoint must be a valid Azure OpenAI URL")
    private String endpoint;

    @NotBlank(message = "Azure OpenAI deployment name is required")
    private String deployment;

    @NotBlank(message = "Azure OpenAI API version is required")
    @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}", message = "API version must be in format YYYY-MM-DD")
    private String apiVersion = "2023-05-15";

    // Getters and setters
    public String getKey() {
        return key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public String getEndpoint() {
        return endpoint;
    }

    public void setEndpoint(String endpoint) {
        // Ensure endpoint ends with /
        if (endpoint != null && !endpoint.endsWith("/")) {
            endpoint += "/";
        }
        this.endpoint = endpoint;
    }

    public String getDeployment() {
        return deployment;
    }

    public void setDeployment(String deployment) {
        this.deployment = deployment;
    }

    public String getApiVersion() {
        return apiVersion;
    }

    public void setApiVersion(String apiVersion) {
        this.apiVersion = apiVersion;
    }

    /**
     * Get the complete URL for chat completions API
     */
    public String getChatCompletionsUrl() {
        return String.format("%sopenai/deployments/%s/chat/completions?api-version=%s", 
                endpoint, deployment, apiVersion);
    }

    /**
     * Validate that all required properties are set
     */
    public void validate() {
        if (key == null || key.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI API key is not configured");
        }
        if (endpoint == null || endpoint.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI endpoint is not configured");
        }
        if (deployment == null || deployment.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI deployment is not configured");
        }
        if (apiVersion == null || apiVersion.trim().isEmpty()) {
            throw new IllegalStateException("Azure OpenAI API version is not configured");
        }
    }

    @Override
    public String toString() {
        return "AzureOpenAiConfigurationProperties{" +
                "key=*****, " +
                "endpoint='" + endpoint + "', " +
                "deployment='" + deployment + "', " +
                "apiVersion='" + apiVersion + "'" +
                "}";
    }
}