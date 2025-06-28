package com.tip.exception;

/**
 * Exception thrown when Natural Language Search processing fails.
 * This is a general exception for NLS-related errors that aren't specific to AI service.
 */
public class NlsProcessingException extends RuntimeException {
    
    private final String errorCode;
    private final String moduleType;
    
    public NlsProcessingException(String message) {
        super(message);
        this.errorCode = null;
        this.moduleType = null;
    }
    
    public NlsProcessingException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = null;
        this.moduleType = null;
    }
    
    public NlsProcessingException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
        this.moduleType = null;
    }
    
    public NlsProcessingException(String message, String errorCode, String moduleType) {
        super(message);
        this.errorCode = errorCode;
        this.moduleType = moduleType;
    }
    
    public NlsProcessingException(String message, String errorCode, String moduleType, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
        this.moduleType = moduleType;
    }
    
    public String getErrorCode() {
        return errorCode;
    }
    
    public String getModuleType() {
        return moduleType;
    }
}