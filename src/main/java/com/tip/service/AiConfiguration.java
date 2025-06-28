package com.tip.service;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/**
 * Configuration properties for Azure OpenAI integration
 */
@Configuration
@ConfigurationProperties(prefix = "ai.azure")
@Validated
public class AiConfiguration {
    
    @NotBlank(message = "Azure OpenAI API key is required")
    private String key;
    
    @NotBlank(message = "Azure OpenAI endpoint is required")
    private String endpoint;
    
    @NotBlank(message = "Azure OpenAI deployment name is required")
    private String deployment;
    
    @NotBlank(message = "Azure OpenAI API version is required")
    private String apiVersion = "2023-05-15";
    
    @NotNull(message = "Connection timeout is required")
    @Positive(message = "Connection timeout must be positive")
    private Integer connectionTimeoutMs = 30000; // 30 seconds
    
    @NotNull(message = "Read timeout is required")
    @Positive(message = "Read timeout must be positive")
    private Integer readTimeoutMs = 60000; // 60 seconds
    
    @NotNull(message = "Max retry attempts is required")
    @Positive(message = "Max retry attempts must be positive")
    private Integer maxRetryAttempts = 3;
    
    @NotNull(message = "Retry delay is required")
    @Positive(message = "Retry delay must be positive")
    private Long retryDelayMs = 1000L; // 1 second
    
    // Rate limiting settings
    @NotNull(message = "Max requests per minute is required")
    @Positive(message = "Max requests per minute must be positive")
    private Integer maxRequestsPerMinute = 60;
    
    @NotNull(message = "Max tokens per request is required")
    @Positive(message = "Max tokens per request must be positive")
    private Integer maxTokensPerRequest = 4000;
    
    // Cost tracking settings
    private Double promptTokenRate = 0.0015; // Per 1K tokens
    private Double completionTokenRate = 0.002; // Per 1K tokens
    private Double dailyCostLimit = 100.0; // USD
    
    // Default AI settings (can be overridden by database settings)
    private Integer defaultMaxTokens = 1000;
    private Double defaultTemperature = 0.7;
    private Double defaultTopP = 0.95;
    private Double defaultFrequencyPenalty = 0.0;
    private Double defaultPresencePenalty = 0.0;
    
    // Constructors
    public AiConfiguration() {}
    
    // Getters and Setters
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
    
    public Integer getConnectionTimeoutMs() {
        return connectionTimeoutMs;
    }
    
    public void setConnectionTimeoutMs(Integer connectionTimeoutMs) {
        this.connectionTimeoutMs = connectionTimeoutMs;
    }
    
    public Integer getReadTimeoutMs() {
        return readTimeoutMs;
    }
    
    public void setReadTimeoutMs(Integer readTimeoutMs) {
        this.readTimeoutMs = readTimeoutMs;
    }
    
    public Integer getMaxRetryAttempts() {
        return maxRetryAttempts;
    }
    
    public void setMaxRetryAttempts(Integer maxRetryAttempts) {
        this.maxRetryAttempts = maxRetryAttempts;
    }
    
    public Long getRetryDelayMs() {
        return retryDelayMs;
    }
    
    public void setRetryDelayMs(Long retryDelayMs) {
        this.retryDelayMs = retryDelayMs;
    }
    
    public Integer getMaxRequestsPerMinute() {
        return maxRequestsPerMinute;
    }
    
    public void setMaxRequestsPerMinute(Integer maxRequestsPerMinute) {
        this.maxRequestsPerMinute = maxRequestsPerMinute;
    }
    
    public Integer getMaxTokensPerRequest() {
        return maxTokensPerRequest;
    }
    
    public void setMaxTokensPerRequest(Integer maxTokensPerRequest) {
        this.maxTokensPerRequest = maxTokensPerRequest;
    }
    
    public Double getPromptTokenRate() {
        return promptTokenRate;
    }
    
    public void setPromptTokenRate(Double promptTokenRate) {
        this.promptTokenRate = promptTokenRate;
    }
    
    public Double getCompletionTokenRate() {
        return completionTokenRate;
    }
    
    public void setCompletionTokenRate(Double completionTokenRate) {
        this.completionTokenRate = completionTokenRate;
    }
    
    public Double getDailyCostLimit() {
        return dailyCostLimit;
    }
    
    public void setDailyCostLimit(Double dailyCostLimit) {
        this.dailyCostLimit = dailyCostLimit;
    }
    
    public Integer getDefaultMaxTokens() {
        return defaultMaxTokens;
    }
    
    public void setDefaultMaxTokens(Integer defaultMaxTokens) {
        this.defaultMaxTokens = defaultMaxTokens;
    }
    
    public Double getDefaultTemperature() {
        return defaultTemperature;
    }
    
    public void setDefaultTemperature(Double defaultTemperature) {
        this.defaultTemperature = defaultTemperature;
    }
    
    public Double getDefaultTopP() {
        return defaultTopP;
    }
    
    public void setDefaultTopP(Double defaultTopP) {
        this.defaultTopP = defaultTopP;
    }
    
    public Double getDefaultFrequencyPenalty() {
        return defaultFrequencyPenalty;
    }
    
    public void setDefaultFrequencyPenalty(Double defaultFrequencyPenalty) {
        this.defaultFrequencyPenalty = defaultFrequencyPenalty;
    }
    
    public Double getDefaultPresencePenalty() {
        return defaultPresencePenalty;
    }
    
    public void setDefaultPresencePenalty(Double defaultPresencePenalty) {
        this.defaultPresencePenalty = defaultPresencePenalty;
    }
    
    /**
     * Get the full API URL for chat completions
     */
    public String getChatCompletionsUrl() {
        return String.format("%s/openai/deployments/%s/chat/completions?api-version=%s", 
            endpoint, deployment, apiVersion);
    }
    
    /**
     * Validate the configuration
     */
    public void validate() {
        if (key == null || key.trim().isEmpty()) {
            throw new IllegalArgumentException("Azure OpenAI API key is required");
        }
        if (endpoint == null || endpoint.trim().isEmpty()) {
            throw new IllegalArgumentException("Azure OpenAI endpoint is required");
        }
        if (deployment == null || deployment.trim().isEmpty()) {
            throw new IllegalArgumentException("Azure OpenAI deployment name is required");
        }
        if (!endpoint.startsWith("https://")) {
            throw new IllegalArgumentException("Azure OpenAI endpoint must use HTTPS");
        }
    }
    
    @Override
    public String toString() {
        return String.format("AiConfiguration{endpoint='%s', deployment='%s', apiVersion='%s', " +
            "connectionTimeout=%dms, readTimeout=%dms, maxRetries=%d}", 
            endpoint, deployment, apiVersion, connectionTimeoutMs, readTimeoutMs, maxRetryAttempts);
    }
}