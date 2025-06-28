package com.tip.exception;

/**
 * Exception thrown when general NLS processing encounters errors.
 * This includes validation failures, configuration errors, and business logic errors.
 */
public class NlsProcessingException extends RuntimeException {
    
    private final String errorType;
    private final String userMessage;
    
    public NlsProcessingException(String message) {
        super(message);
        this.errorType = "GENERAL";
        this.userMessage = message;
    }
    
    public NlsProcessingException(String message, Throwable cause) {
        super(message, cause);
        this.errorType = "GENERAL";
        this.userMessage = message;
    }
    
    public NlsProcessingException(String message, String errorType) {
        super(message);
        this.errorType = errorType;
        this.userMessage = message;
    }
    
    public NlsProcessingException(String message, String errorType, String userMessage) {
        super(message);
        this.errorType = errorType;
        this.userMessage = userMessage;
    }
    
    public NlsProcessingException(String message, String errorType, String userMessage, Throwable cause) {
        super(message, cause);
        this.errorType = errorType;
        this.userMessage = userMessage;
    }
    
    public String getErrorType() {
        return errorType;
    }
    
    public String getUserMessage() {
        return userMessage;
    }
    
    /**
     * Create a validation error
     */
    public static NlsProcessingException validationError(String message) {
        return new NlsProcessingException(message, "VALIDATION", 
            "Invalid input: " + message);
    }
    
    /**
     * Create a configuration error
     */
    public static NlsProcessingException configurationError(String message) {
        return new NlsProcessingException(message, "CONFIGURATION", 
            "Configuration error. Please contact support.");
    }
    
    /**
     * Create a business rule error
     */
    public static NlsProcessingException businessRuleError(String message) {
        return new NlsProcessingException(message, "BUSINESS_RULE", 
            "Business rule violation: " + message);
    }
    
    /**
     * Create a security error
     */
    public static NlsProcessingException securityError(String message) {
        return new NlsProcessingException(message, "SECURITY", 
            "Security validation failed.");
    }
}