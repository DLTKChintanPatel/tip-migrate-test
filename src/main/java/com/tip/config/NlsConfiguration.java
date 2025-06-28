package com.tip.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Min;
import javax.validation.constraints.Max;

/**
 * Configuration class for Natural Language Search features.
 * Provides configuration properties and beans for NLS functionality.
 */
@Configuration
public class NlsConfiguration {
    
    /**
     * Configuration properties for Azure OpenAI integration.
     */
    @ConfigurationProperties(prefix = "ai.azure")
    @Validated
    public static class AzureOpenAiProperties {
        
        /**
         * Azure OpenAI API key
         */
        @NotBlank(message = "Azure OpenAI API key must be configured")
        private String key;
        
        /**
         * Azure OpenAI endpoint URL
         */
        @NotBlank(message = "Azure OpenAI endpoint must be configured")
        private String endpoint;
        
        /**
         * Azure OpenAI deployment name
         */
        @NotBlank(message = "Azure OpenAI deployment name must be configured")
        private String deployment;
        
        /**
         * Maximum tokens for AI responses
         */
        @Min(value = 100, message = "Max tokens must be at least 100")
        @Max(value = 4000, message = "Max tokens must not exceed 4000")
        private Integer maxTokens = 1000;
        
        /**
         * Temperature setting for AI creativity (0.0 to 2.0)
         */
        @Min(value = 0, message = "Temperature must be at least 0.0")
        @Max(value = 2, message = "Temperature must not exceed 2.0")
        private Double temperature = 0.7;
        
        /**
         * Connection timeout in milliseconds
         */
        @Min(value = 1000, message = "Connection timeout must be at least 1000ms")
        private Integer connectionTimeoutMs = 30000;
        
        /**
         * Read timeout in milliseconds
         */
        @Min(value = 1000, message = "Read timeout must be at least 1000ms")
        private Integer readTimeoutMs = 60000;
        
        // Getters and setters
        public String getKey() { return key; }
        public void setKey(String key) { this.key = key; }
        
        public String getEndpoint() { return endpoint; }
        public void setEndpoint(String endpoint) { this.endpoint = endpoint; }
        
        public String getDeployment() { return deployment; }
        public void setDeployment(String deployment) { this.deployment = deployment; }
        
        public Integer getMaxTokens() { return maxTokens; }
        public void setMaxTokens(Integer maxTokens) { this.maxTokens = maxTokens; }
        
        public Double getTemperature() { return temperature; }
        public void setTemperature(Double temperature) { this.temperature = temperature; }
        
        public Integer getConnectionTimeoutMs() { return connectionTimeoutMs; }
        public void setConnectionTimeoutMs(Integer connectionTimeoutMs) { this.connectionTimeoutMs = connectionTimeoutMs; }
        
        public Integer getReadTimeoutMs() { return readTimeoutMs; }
        public void setReadTimeoutMs(Integer readTimeoutMs) { this.readTimeoutMs = readTimeoutMs; }
    }
    
    /**
     * Configuration properties for NLS features.
     */
    @ConfigurationProperties(prefix = "nls")
    @Validated
    public static class NlsProperties {
        
        /**
         * Enable/disable query caching
         */
        private Boolean cacheEnabled = true;
        
        /**
         * Cache TTL in hours
         */
        @Min(value = 1, message = "Cache TTL must be at least 1 hour")
        @Max(value = 168, message = "Cache TTL must not exceed 168 hours (1 week)")
        private Integer cacheTtlHours = 24;
        
        /**
         * Maximum query length in characters
         */
        @Min(value = 10, message = "Max query length must be at least 10 characters")
        @Max(value = 1000, message = "Max query length must not exceed 1000 characters")
        private Integer maxQueryLength = 500;
        
        /**
         * Rate limiting: max queries per user per hour
         */
        @Min(value = 1, message = "Rate limit must be at least 1 query per hour")
        private Integer maxQueriesPerHour = 100;
        
        /**
         * Security validation enabled
         */
        private Boolean securityValidationEnabled = true;
        
        /**
         * Audit logging enabled
         */
        private Boolean auditLoggingEnabled = true;
        
        // Getters and setters
        public Boolean getCacheEnabled() { return cacheEnabled; }
        public void setCacheEnabled(Boolean cacheEnabled) { this.cacheEnabled = cacheEnabled; }
        
        public Integer getCacheTtlHours() { return cacheTtlHours; }
        public void setCacheTtlHours(Integer cacheTtlHours) { this.cacheTtlHours = cacheTtlHours; }
        
        public Integer getMaxQueryLength() { return maxQueryLength; }
        public void setMaxQueryLength(Integer maxQueryLength) { this.maxQueryLength = maxQueryLength; }
        
        public Integer getMaxQueriesPerHour() { return maxQueriesPerHour; }
        public void setMaxQueriesPerHour(Integer maxQueriesPerHour) { this.maxQueriesPerHour = maxQueriesPerHour; }
        
        public Boolean getSecurityValidationEnabled() { return securityValidationEnabled; }
        public void setSecurityValidationEnabled(Boolean securityValidationEnabled) { this.securityValidationEnabled = securityValidationEnabled; }
        
        public Boolean getAuditLoggingEnabled() { return auditLoggingEnabled; }
        public void setAuditLoggingEnabled(Boolean auditLoggingEnabled) { this.auditLoggingEnabled = auditLoggingEnabled; }
    }
    
    /**
     * Register Azure OpenAI properties bean.
     */
    @Bean
    @ConfigurationProperties(prefix = "ai.azure")
    public AzureOpenAiProperties azureOpenAiProperties() {
        return new AzureOpenAiProperties();
    }
    
    /**
     * Register NLS properties bean.
     */
    @Bean
    @ConfigurationProperties(prefix = "nls")
    public NlsProperties nlsProperties() {
        return new NlsProperties();
    }
}