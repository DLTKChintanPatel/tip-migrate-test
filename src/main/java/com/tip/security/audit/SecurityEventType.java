package com.tip.security.audit;

/**
 * Enumeration of all security event types for audit logging.
 * Used to categorize security events for monitoring, alerting,
 * and compliance reporting.
 */
public enum SecurityEventType {
    
    // Validation Events
    VALIDATION_SUCCESS("Security validation completed successfully"),
    VALIDATION_FAILED("Security validation failed"),
    VALIDATION_ERROR("System error during security validation"),
    
    // Attack Detection Events
    SQL_INJECTION_ATTEMPT("SQL injection attack attempt detected"),
    PROMPT_INJECTION_ATTEMPT("Prompt injection attack attempt detected"),
    XSS_ATTEMPT("Cross-site scripting attack attempt detected"),
    COMMAND_INJECTION_ATTEMPT("Command injection attack attempt detected"),
    PATH_TRAVERSAL_ATTEMPT("Path traversal attack attempt detected"),
    
    // Access Control Events
    UNAUTHORIZED_ACCESS("Unauthorized access attempt"),
    PRIVILEGE_ESCALATION_ATTEMPT("Privilege escalation attempt"),
    UNAUTHORIZED_FIELD_ACCESS("Unauthorized field access attempt"),
    UNAUTHORIZED_OPERATION("Unauthorized operation attempt"),
    
    // Authentication and Authorization Events
    LOGIN_SUCCESS("User login successful"),
    LOGIN_FAILED("User login failed"),
    LOGOUT_SUCCESS("User logout successful"),
    SESSION_EXPIRED("User session expired"),
    TOKEN_VALIDATION_FAILED("Token validation failed"),
    PERMISSION_DENIED("Permission denied"),
    
    // Rate Limiting and DoS Protection Events
    RATE_LIMIT_EXCEEDED("Rate limit exceeded"),
    DOS_ATTEMPT("Denial of service attempt detected"),
    SUSPICIOUS_ACTIVITY_PATTERN("Suspicious activity pattern detected"),
    
    // Data Protection Events
    DATA_EXFILTRATION_ATTEMPT("Potential data exfiltration attempt"),
    SENSITIVE_DATA_ACCESS("Sensitive data access"),
    BULK_DATA_REQUEST("Bulk data request"),
    OVERLY_BROAD_QUERY("Overly broad query detected"),
    
    // Business Rule Violations
    BUSINESS_RULE_VIOLATION("Business rule violation"),
    DATA_INTEGRITY_VIOLATION("Data integrity violation"),
    POLICY_VIOLATION("Security policy violation"),
    
    // System Events
    SYSTEM_STARTUP("System startup"),
    SYSTEM_SHUTDOWN("System shutdown"),
    CONFIGURATION_CHANGE("Security configuration change"),
    SECURITY_POLICY_UPDATE("Security policy update"),
    
    // AI/ML Specific Events
    AI_MODEL_MANIPULATION("AI model manipulation attempt"),
    TRAINING_DATA_POISONING("Training data poisoning attempt"),
    MODEL_INVERSION_ATTACK("Model inversion attack attempt"),
    
    // Performance and Anomaly Events
    PERFORMANCE_ANOMALY("Performance anomaly detected"),
    RESOURCE_EXHAUSTION("Resource exhaustion detected"),
    UNUSUAL_TRAFFIC_PATTERN("Unusual traffic pattern"),
    
    // Compliance and Audit Events
    AUDIT_LOG_ACCESS("Audit log access"),
    COMPLIANCE_VIOLATION("Compliance violation"),
    REGULATORY_ALERT("Regulatory compliance alert"),
    
    // Incident Response Events
    SECURITY_INCIDENT_CREATED("Security incident created"),
    SECURITY_INCIDENT_ESCALATED("Security incident escalated"),
    SECURITY_INCIDENT_RESOLVED("Security incident resolved"),
    
    // Monitoring and Health Events
    SECURITY_MONITOR_ALERT("Security monitoring alert"),
    HEALTH_CHECK_FAILED("Security health check failed"),
    ALERT_THRESHOLD_EXCEEDED("Alert threshold exceeded");
    
    private final String description;
    
    SecurityEventType(String description) {
        this.description = description;
    }
    
    public String getDescription() {
        return description;
    }
    
    /**
     * Check if this event type represents an attack
     */
    public boolean isAttack() {
        return this == SQL_INJECTION_ATTEMPT ||
               this == PROMPT_INJECTION_ATTEMPT ||
               this == XSS_ATTEMPT ||
               this == COMMAND_INJECTION_ATTEMPT ||
               this == PATH_TRAVERSAL_ATTEMPT ||
               this == PRIVILEGE_ESCALATION_ATTEMPT ||
               this == DOS_ATTEMPT ||
               this == DATA_EXFILTRATION_ATTEMPT ||
               this == AI_MODEL_MANIPULATION ||
               this == TRAINING_DATA_POISONING ||
               this == MODEL_INVERSION_ATTACK;
    }
    
    /**
     * Check if this event type requires immediate attention
     */
    public boolean requiresImmediateAttention() {
        return isAttack() ||
               this == SYSTEM_SHUTDOWN ||
               this == SECURITY_INCIDENT_CREATED ||
               this == COMPLIANCE_VIOLATION ||
               this == RESOURCE_EXHAUSTION;
    }
    
    /**
     * Check if this event type is compliance-relevant
     */
    public boolean isComplianceRelevant() {
        return this != PERFORMANCE_ANOMALY &&
               this != HEALTH_CHECK_FAILED &&
               this != UNUSUAL_TRAFFIC_PATTERN;
    }
}