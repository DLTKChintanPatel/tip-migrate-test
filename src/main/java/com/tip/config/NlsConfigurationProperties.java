package com.tip.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import javax.validation.Valid;
import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

/**
 * Configuration properties for Natural Language Search (NLS) feature
 * with validation to ensure correct configuration at startup
 */
@Component
@ConfigurationProperties(prefix = "nls")
@Validated
public class NlsConfigurationProperties {

    @Valid
    @NotNull
    private Ai ai = new Ai();

    @Valid
    @NotNull
    private Cache cache = new Cache();

    @Valid
    @NotNull
    private Security security = new Security();

    public static class Ai {
        @Min(value = 100, message = "Maximum tokens must be at least 100")
        @Max(value = 4000, message = "Maximum tokens cannot exceed 4000")
        private Integer maxTokens = 1000;

        @Min(value = 0, message = "Temperature must be between 0 and 2")
        @Max(value = 2, message = "Temperature must be between 0 and 2")
        private Double temperature = 0.7;

        @Valid
        @NotNull
        private Timeout timeout = new Timeout();

        public static class Timeout {
            @Min(value = 5000, message = "Connect timeout must be at least 5 seconds")
            @Max(value = 120000, message = "Connect timeout cannot exceed 2 minutes")
            private Integer connect = 30000;

            @Min(value = 10000, message = "Read timeout must be at least 10 seconds")
            @Max(value = 300000, message = "Read timeout cannot exceed 5 minutes")
            private Integer read = 60000;

            // Getters and setters
            public Integer getConnect() { return connect; }
            public void setConnect(Integer connect) { this.connect = connect; }
            public Integer getRead() { return read; }
            public void setRead(Integer read) { this.read = read; }
        }

        // Getters and setters
        public Integer getMaxTokens() { return maxTokens; }
        public void setMaxTokens(Integer maxTokens) { this.maxTokens = maxTokens; }
        public Double getTemperature() { return temperature; }
        public void setTemperature(Double temperature) { this.temperature = temperature; }
        public Timeout getTimeout() { return timeout; }
        public void setTimeout(Timeout timeout) { this.timeout = timeout; }
    }

    public static class Cache {
        @NotNull
        private Boolean enabled = true;

        @Min(value = 1, message = "Cache TTL must be at least 1 hour")
        @Max(value = 168, message = "Cache TTL cannot exceed 7 days (168 hours)")
        private Integer ttlHours = 24;

        // Getters and setters
        public Boolean getEnabled() { return enabled; }
        public void setEnabled(Boolean enabled) { this.enabled = enabled; }
        public Integer getTtlHours() { return ttlHours; }
        public void setTtlHours(Integer ttlHours) { this.ttlHours = ttlHours; }
    }

    public static class Security {
        @Min(value = 50, message = "Maximum query length must be at least 50 characters")
        @Max(value = 1000, message = "Maximum query length cannot exceed 1000 characters")
        private Integer maxQueryLength = 500;

        @Valid
        @NotNull
        private RateLimit rateLimit = new RateLimit();

        @Valid
        @NotNull
        private Audit audit = new Audit();

        public static class RateLimit {
            @Min(value = 5, message = "Rate limit must be at least 5 requests per minute")
            @Max(value = 100, message = "Rate limit cannot exceed 100 requests per minute")
            private Integer requestsPerMinute = 20;

            // Getters and setters
            public Integer getRequestsPerMinute() { return requestsPerMinute; }
            public void setRequestsPerMinute(Integer requestsPerMinute) { this.requestsPerMinute = requestsPerMinute; }
        }

        public static class Audit {
            @NotNull
            private Boolean enabled = true;

            // Getters and setters
            public Boolean getEnabled() { return enabled; }
            public void setEnabled(Boolean enabled) { this.enabled = enabled; }
        }

        // Getters and setters
        public Integer getMaxQueryLength() { return maxQueryLength; }
        public void setMaxQueryLength(Integer maxQueryLength) { this.maxQueryLength = maxQueryLength; }
        public RateLimit getRateLimit() { return rateLimit; }
        public void setRateLimit(RateLimit rateLimit) { this.rateLimit = rateLimit; }
        public Audit getAudit() { return audit; }
        public void setAudit(Audit audit) { this.audit = audit; }
    }

    // Main getters and setters
    public Ai getAi() { return ai; }
    public void setAi(Ai ai) { this.ai = ai; }
    public Cache getCache() { return cache; }
    public void setCache(Cache cache) { this.cache = cache; }
    public Security getSecurity() { return security; }
    public void setSecurity(Security security) { this.security = security; }
}