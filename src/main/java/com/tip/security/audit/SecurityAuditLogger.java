package com.tip.security.audit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Comprehensive security audit logging system for tracking all security events
 * in the Natural Language Search system. Provides structured logging for 
 * compliance, monitoring, and incident response.
 */
@Component
public class SecurityAuditLogger {
    
    private static final Logger securityLog = LoggerFactory.getLogger("security.audit");
    private static final Logger alertLog = LoggerFactory.getLogger("security.alerts");
    private static final Logger complianceLog = LoggerFactory.getLogger("security.compliance");
    
    /**
     * Log a security event with full context
     */
    public void logSecurityEvent(SecurityEvent event) {
        try {
            // Set up MDC for structured logging
            MDC.put("eventId", event.getEventId());
            MDC.put("eventType", event.getEventType().name());
            MDC.put("severity", event.getSeverity().name());
            MDC.put("userId", event.getUserId());
            MDC.put("moduleType", event.getModuleType());
            MDC.put("sessionId", event.getSessionId());
            MDC.put("ipAddress", event.getIpAddress());
            MDC.put("userAgent", event.getUserAgent());
            
            // Create structured log message
            Map<String, Object> logData = new HashMap<>();
            logData.put("eventId", event.getEventId());
            logData.put("timestamp", event.getTimestamp());
            logData.put("eventType", event.getEventType());
            logData.put("severity", event.getSeverity());
            logData.put("userId", event.getUserId());
            logData.put("moduleType", event.getModuleType());
            logData.put("sessionId", event.getSessionId());
            logData.put("ipAddress", event.getIpAddress());
            logData.put("userAgent", event.getUserAgent());
            logData.put("message", event.getMessage());
            logData.put("details", event.getDetails());
            logData.put("duration", event.getDuration());
            logData.put("success", event.isSuccess());
            
            if (event.getException() != null) {
                logData.put("exception", event.getException().getClass().getSimpleName());
                logData.put("exceptionMessage", event.getException().getMessage());
            }
            
            // Log to appropriate logger based on severity
            switch (event.getSeverity()) {
                case CRITICAL:
                case HIGH:
                    alertLog.error("Security Alert: {}", logData);
                    securityLog.error("Security Event: {}", logData);
                    break;
                case MEDIUM:
                    securityLog.warn("Security Event: {}", logData);
                    break;
                case LOW:
                case INFO:
                    securityLog.info("Security Event: {}", logData);
                    break;
            }
            
            // Log compliance events separately
            if (event.isComplianceRelevant()) {
                complianceLog.info("Compliance Event: {}", logData);
            }
            
        } finally {
            // Always clear MDC
            MDC.clear();
        }
    }
    
    /**
     * Log a validation success event
     */
    public void logValidationSuccess(String userId, String moduleType, Map<String, Object> context) {
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.VALIDATION_SUCCESS)
            .severity(SecuritySeverity.INFO)
            .userId(userId)
            .moduleType(moduleType)
            .message("Security validation completed successfully")
            .details(context)
            .success(true)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log a validation failure event
     */
    public void logValidationFailure(String userId, String moduleType, String reason, 
                                   Map<String, Object> context, Exception exception) {
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.VALIDATION_FAILED)
            .severity(determineSeverityFromReason(reason))
            .userId(userId)
            .moduleType(moduleType)
            .message("Security validation failed: " + reason)
            .details(context)
            .exception(exception)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log SQL injection attempt
     */
    public void logSqlInjectionAttempt(String userId, String moduleType, String fieldName, 
                                     String maliciousValue, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("attackType", "SQL_INJECTION");
        details.put("fieldName", fieldName);
        details.put("maliciousValue", sanitizeForLogging(maliciousValue));
        details.put("detectionMethod", "PATTERN_MATCHING");
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.SQL_INJECTION_ATTEMPT)
            .severity(SecuritySeverity.HIGH)
            .userId(userId)
            .moduleType(moduleType)
            .message("SQL injection attempt detected in field: " + fieldName)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
        
        // Also log to alert system for immediate response
        alertLog.error("SECURITY ALERT: SQL injection attempt by user {} in field {}: {}", 
            userId, fieldName, sanitizeForLogging(maliciousValue));
    }
    
    /**
     * Log prompt injection attempt
     */
    public void logPromptInjectionAttempt(String userId, String moduleType, String fieldName, 
                                        String maliciousPrompt, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("attackType", "PROMPT_INJECTION");
        details.put("fieldName", fieldName);
        details.put("maliciousPrompt", sanitizeForLogging(maliciousPrompt));
        details.put("detectionMethod", "PATTERN_MATCHING");
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.PROMPT_INJECTION_ATTEMPT)
            .severity(SecuritySeverity.HIGH)
            .userId(userId)
            .moduleType(moduleType)
            .message("Prompt injection attempt detected in field: " + fieldName)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
        
        alertLog.error("SECURITY ALERT: Prompt injection attempt by user {} in field {}: {}", 
            userId, fieldName, sanitizeForLogging(maliciousPrompt));
    }
    
    /**
     * Log XSS attempt
     */
    public void logXssAttempt(String userId, String moduleType, String fieldName, 
                            String maliciousScript, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("attackType", "XSS");
        details.put("fieldName", fieldName);
        details.put("maliciousScript", sanitizeForLogging(maliciousScript));
        details.put("detectionMethod", "PATTERN_MATCHING");
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.XSS_ATTEMPT)
            .severity(SecuritySeverity.MEDIUM)
            .userId(userId)
            .moduleType(moduleType)
            .message("XSS attempt detected in field: " + fieldName)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log rate limiting violation
     */
    public void logRateLimitViolation(String userId, int requestCount, int limit, 
                                    long windowMs, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("requestCount", requestCount);
        details.put("limit", limit);
        details.put("windowMs", windowMs);
        details.put("violationType", "RATE_LIMIT_EXCEEDED");
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.RATE_LIMIT_EXCEEDED)
            .severity(SecuritySeverity.MEDIUM)
            .userId(userId)
            .message(String.format("Rate limit exceeded: %d requests in %dms (limit: %d)", 
                requestCount, windowMs, limit))
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log unauthorized field access attempt
     */
    public void logUnauthorizedFieldAccess(String userId, String moduleType, String fieldName, 
                                         Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("unauthorizedField", fieldName);
        details.put("accessType", "FIELD_ACCESS");
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.UNAUTHORIZED_ACCESS)
            .severity(SecuritySeverity.MEDIUM)
            .userId(userId)
            .moduleType(moduleType)
            .message("Unauthorized field access attempt: " + fieldName)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log data exfiltration attempt
     */
    public void logDataExfiltrationAttempt(String userId, String moduleType, String reason, 
                                         Map<String, Object> queryParams, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("exfiltrationType", reason);
        details.put("queryComplexity", calculateQueryComplexity(queryParams));
        details.put("parameterCount", queryParams != null ? queryParams.size() : 0);
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.DATA_EXFILTRATION_ATTEMPT)
            .severity(SecuritySeverity.HIGH)
            .userId(userId)
            .moduleType(moduleType)
            .message("Potential data exfiltration attempt: " + reason)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
        
        alertLog.warn("SECURITY ALERT: Potential data exfiltration by user {}: {}", userId, reason);
    }
    
    /**
     * Log authentication/authorization events
     */
    public void logAuthEvent(String userId, SecurityEventType eventType, boolean success, 
                           String message, Map<String, Object> context) {
        SecurityEvent event = SecurityEvent.builder()
            .eventType(eventType)
            .severity(success ? SecuritySeverity.INFO : SecuritySeverity.MEDIUM)
            .userId(userId)
            .message(message)
            .details(context)
            .success(success)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log system events (startup, shutdown, configuration changes)
     */
    public void logSystemEvent(SecurityEventType eventType, String message, 
                             Map<String, Object> context) {
        SecurityEvent event = SecurityEvent.builder()
            .eventType(eventType)
            .severity(SecuritySeverity.INFO)
            .userId("SYSTEM")
            .message(message)
            .details(context)
            .success(true)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log business rule violations
     */
    public void logBusinessRuleViolation(String userId, String moduleType, String ruleName, 
                                       String violation, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("ruleName", ruleName);
        details.put("violation", violation);
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.BUSINESS_RULE_VIOLATION)
            .severity(SecuritySeverity.LOW)
            .userId(userId)
            .moduleType(moduleType)
            .message("Business rule violation: " + ruleName + " - " + violation)
            .details(details)
            .success(false)
            .complianceRelevant(true)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Log performance anomalies that might indicate attacks
     */
    public void logPerformanceAnomaly(String userId, String moduleType, String anomalyType, 
                                    long duration, Map<String, Object> context) {
        Map<String, Object> details = new HashMap<>(context != null ? context : new HashMap<>());
        details.put("anomalyType", anomalyType);
        details.put("duration", duration);
        details.put("threshold", getPerformanceThreshold(anomalyType));
        
        SecurityEvent event = SecurityEvent.builder()
            .eventType(SecurityEventType.PERFORMANCE_ANOMALY)
            .severity(SecuritySeverity.LOW)
            .userId(userId)
            .moduleType(moduleType)
            .message(String.format("Performance anomaly detected: %s took %dms", anomalyType, duration))
            .details(details)
            .success(true)
            .complianceRelevant(false)
            .duration(duration)
            .build();
            
        logSecurityEvent(event);
    }
    
    /**
     * Create correlation ID for tracking related events
     */
    public String createCorrelationId() {
        return UUID.randomUUID().toString();
    }
    
    /**
     * Determine severity based on failure reason
     */
    private SecuritySeverity determineSeverityFromReason(String reason) {
        if (reason == null) {
            return SecuritySeverity.MEDIUM;
        }
        
        String lowerReason = reason.toLowerCase();
        
        if (lowerReason.contains("sql injection") || lowerReason.contains("prompt injection")) {
            return SecuritySeverity.HIGH;
        } else if (lowerReason.contains("xss") || lowerReason.contains("unauthorized")) {
            return SecuritySeverity.MEDIUM;
        } else if (lowerReason.contains("rate limit") || lowerReason.contains("too many")) {
            return SecuritySeverity.MEDIUM;
        } else if (lowerReason.contains("business rule") || lowerReason.contains("validation")) {
            return SecuritySeverity.LOW;
        }
        
        return SecuritySeverity.MEDIUM;
    }
    
    /**
     * Sanitize values for safe logging (prevent log injection)
     */
    private String sanitizeForLogging(String value) {
        if (value == null) {
            return null;
        }
        
        // Remove control characters and limit length
        String sanitized = value.replaceAll("[\\r\\n\\t]", " ")
                               .replaceAll("\\s+", " ")
                               .trim();
        
        // Limit length to prevent log flooding
        if (sanitized.length() > 200) {
            sanitized = sanitized.substring(0, 200) + "...[TRUNCATED]";
        }
        
        return sanitized;
    }
    
    /**
     * Calculate query complexity for logging
     */
    private int calculateQueryComplexity(Map<String, Object> queryParams) {
        if (queryParams == null) {
            return 0;
        }
        
        int complexity = queryParams.size();
        
        for (Object value : queryParams.values()) {
            if (value instanceof String) {
                complexity += ((String) value).length() / 10;
            } else if (value instanceof Map) {
                complexity += 5;
            } else if (value instanceof Iterable) {
                Iterable<?> iterable = (Iterable<?>) value;
                for (Object item : iterable) {
                    complexity += 1;
                }
            }
        }
        
        return complexity;
    }
    
    /**
     * Get performance threshold for anomaly detection
     */
    private long getPerformanceThreshold(String anomalyType) {
        switch (anomalyType.toLowerCase()) {
            case "validation":
                return 1000; // 1 second
            case "query_processing":
                return 5000; // 5 seconds
            case "ai_request":
                return 10000; // 10 seconds
            default:
                return 2000; // 2 seconds default
        }
    }
}