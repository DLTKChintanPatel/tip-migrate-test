package com.tiptech.tipqaweb.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaweb.logging.StructuredLogger;
import com.tiptech.tipqaweb.logging.AuditLogger;
import com.tiptech.tipqaweb.logging.SecurityLogger;
import com.tiptech.tipqaweb.logging.PerformanceLogger;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

/**
 * Configuration for structured logging system in TIP application.
 * Provides JSON-based logging with correlation IDs, contextual information,
 * and specialized loggers for different event types.
 */
@Configuration
public class StructuredLoggingConfig {

    /**
     * Primary ObjectMapper for JSON serialization in logging
     */
    @Bean
    @Primary
    public ObjectMapper loggingObjectMapper() {
        ObjectMapper mapper = new ObjectMapper();
        // Configure for logging-specific serialization
        mapper.findAndRegisterModules();
        return mapper;
    }

    /**
     * Main structured logger for application events
     */
    @Bean
    public StructuredLogger structuredLogger(ObjectMapper objectMapper) {
        return new StructuredLogger(objectMapper);
    }

    /**
     * Specialized audit logger for compliance and data change tracking
     */
    @Bean
    public AuditLogger auditLogger(StructuredLogger structuredLogger) {
        return new AuditLogger(structuredLogger);
    }

    /**
     * Security-focused logger for authentication, authorization, and security events
     */
    @Bean
    public SecurityLogger securityLogger(StructuredLogger structuredLogger) {
        return new SecurityLogger(structuredLogger);
    }

    /**
     * Performance logger for monitoring system performance and identifying bottlenecks
     */
    @Bean
    public PerformanceLogger performanceLogger(StructuredLogger structuredLogger) {
        return new PerformanceLogger(structuredLogger);
    }
}