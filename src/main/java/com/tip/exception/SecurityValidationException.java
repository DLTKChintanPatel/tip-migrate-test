package com.tip.exception;

/**
 * Exception thrown when security validation fails.
 * This includes SQL injection detection, field validation, and other security checks.
 */
public class SecurityValidationException extends RuntimeException {
    
    private final String violationType;
    private final String fieldName;
    private final Object rejectedValue;
    
    public SecurityValidationException(String message) {
        super(message);
        this.violationType = null;
        this.fieldName = null;
        this.rejectedValue = null;
    }
    
    public SecurityValidationException(String message, String violationType) {
        super(message);
        this.violationType = violationType;
        this.fieldName = null;
        this.rejectedValue = null;
    }
    
    public SecurityValidationException(String message, String violationType, String fieldName) {
        super(message);
        this.violationType = violationType;
        this.fieldName = fieldName;
        this.rejectedValue = null;
    }
    
    public SecurityValidationException(String message, String violationType, String fieldName, Object rejectedValue) {
        super(message);
        this.violationType = violationType;
        this.fieldName = fieldName;
        this.rejectedValue = rejectedValue;
    }
    
    public SecurityValidationException(String message, Throwable cause) {
        super(message, cause);
        this.violationType = null;
        this.fieldName = null;
        this.rejectedValue = null;
    }
    
    public String getViolationType() {
        return violationType;
    }
    
    public String getFieldName() {
        return fieldName;
    }
    
    public Object getRejectedValue() {
        return rejectedValue;
    }
    
    /**
     * Check if this is a high-severity security violation
     */
    public boolean isHighSeverity() {
        return "SQL_INJECTION".equals(violationType) || 
               "COMMAND_INJECTION".equals(violationType) ||
               "SCRIPT_INJECTION".equals(violationType);
    }
}