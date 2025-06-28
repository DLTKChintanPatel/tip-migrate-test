package com.tip.security.audit;

/**
 * Security severity levels for audit events.
 * Used to prioritize security events for monitoring,
 * alerting, and incident response.
 */
public enum SecuritySeverity {
    
    /**
     * Critical security events requiring immediate action.
     * Examples: Active attacks, system compromise, data breach
     */
    CRITICAL(5, "Critical"),
    
    /**
     * High severity events requiring urgent attention.
     * Examples: Security violations, unauthorized access attempts
     */
    HIGH(4, "High"),
    
    /**
     * Medium severity events requiring timely attention.
     * Examples: Policy violations, suspicious activity
     */
    MEDIUM(3, "Medium"),
    
    /**
     * Low severity events for monitoring and trending.
     * Examples: Business rule violations, minor anomalies
     */
    LOW(2, "Low"),
    
    /**
     * Informational events for audit trail and compliance.
     * Examples: Successful operations, normal system events
     */
    INFO(1, "Info");
    
    private final int level;
    private final String displayName;
    
    SecuritySeverity(int level, String displayName) {
        this.level = level;
        this.displayName = displayName;
    }
    
    public int getLevel() {
        return level;
    }
    
    public String getDisplayName() {
        return displayName;
    }
    
    /**
     * Check if this severity requires immediate attention
     */
    public boolean requiresImmediateAttention() {
        return this == CRITICAL || this == HIGH;
    }
    
    /**
     * Check if this severity should trigger alerts
     */
    public boolean shouldTriggerAlert() {
        return this == CRITICAL || this == HIGH || this == MEDIUM;
    }
    
    /**
     * Check if this severity requires escalation
     */
    public boolean requiresEscalation() {
        return this == CRITICAL;
    }
    
    /**
     * Get severity from level number
     */
    public static SecuritySeverity fromLevel(int level) {
        for (SecuritySeverity severity : values()) {
            if (severity.level == level) {
                return severity;
            }
        }
        return INFO; // Default to INFO for unknown levels
    }
    
    /**
     * Get severity from string (case-insensitive)
     */
    public static SecuritySeverity fromString(String severityStr) {
        if (severityStr == null || severityStr.trim().isEmpty()) {
            return INFO;
        }
        
        try {
            return valueOf(severityStr.toUpperCase().trim());
        } catch (IllegalArgumentException e) {
            return INFO; // Default to INFO for unknown strings
        }
    }
    
    /**
     * Compare severities (higher level = more severe)
     */
    public boolean isMoreSevereThan(SecuritySeverity other) {
        return this.level > other.level;
    }
    
    /**
     * Compare severities (lower level = less severe)
     */
    public boolean isLessSevereThan(SecuritySeverity other) {
        return this.level < other.level;
    }
    
    @Override
    public String toString() {
        return displayName;
    }
}