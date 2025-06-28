package com.tip.service.exception;

/**
 * Exception thrown when Natural Language Search processing fails
 * This exception represents general processing errors that occur during
 * NLS query processing, distinct from AI service specific errors.
 * 
 * @author Agent 4 - AI Integration Agent
 * @version 1.0
 * @since 2025-06-28
 */
public class NlsProcessingException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    /**
     * Error code for categorizing different types of processing failures
     */
    private final String errorCode;

    /**
     * Constructor with message only
     * 
     * @param message error description
     */
    public NlsProcessingException(String message) {
        super(message);
        this.errorCode = "NLS_PROCESSING_ERROR";
    }

    /**
     * Constructor with message and cause
     * 
     * @param message error description
     * @param cause underlying cause
     */
    public NlsProcessingException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = "NLS_PROCESSING_ERROR";
    }

    /**
     * Constructor with message, cause, and error code
     * 
     * @param message error description
     * @param cause underlying cause
     * @param errorCode specific error code for categorization
     */
    public NlsProcessingException(String message, Throwable cause, String errorCode) {
        super(message, cause);
        this.errorCode = errorCode != null ? errorCode : "NLS_PROCESSING_ERROR";
    }

    /**
     * Constructor with message and error code
     * 
     * @param message error description
     * @param errorCode specific error code for categorization
     */
    public NlsProcessingException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode != null ? errorCode : "NLS_PROCESSING_ERROR";
    }

    /**
     * Get the error code for this exception
     * 
     * @return error code
     */
    public String getErrorCode() {
        return errorCode;
    }

    /**
     * Static factory method for module configuration errors
     * 
     * @param moduleType the module type that caused the error
     * @param message error description
     * @return NlsProcessingException with module-specific error code
     */
    public static NlsProcessingException moduleConfigurationError(String moduleType, String message) {
        return new NlsProcessingException(
            String.format("Module configuration error for %s: %s", moduleType, message),
            "MODULE_CONFIG_ERROR"
        );
    }

    /**
     * Static factory method for validation errors
     * 
     * @param message error description
     * @return NlsProcessingException with validation error code
     */
    public static NlsProcessingException validationError(String message) {
        return new NlsProcessingException(message, "VALIDATION_ERROR");
    }

    /**
     * Static factory method for cache errors
     * 
     * @param message error description
     * @param cause underlying cause
     * @return NlsProcessingException with cache error code
     */
    public static NlsProcessingException cacheError(String message, Throwable cause) {
        return new NlsProcessingException(message, cause, "CACHE_ERROR");
    }

    /**
     * Static factory method for history management errors
     * 
     * @param message error description
     * @param cause underlying cause
     * @return NlsProcessingException with history error code
     */
    public static NlsProcessingException historyError(String message, Throwable cause) {
        return new NlsProcessingException(message, cause, "HISTORY_ERROR");
    }

    /**
     * Static factory method for security validation errors
     * 
     * @param message error description
     * @return NlsProcessingException with security error code
     */
    public static NlsProcessingException securityError(String message) {
        return new NlsProcessingException(message, "SECURITY_ERROR");
    }

    @Override
    public String toString() {
        return String.format("NlsProcessingException{errorCode='%s', message='%s'}", 
                           errorCode, getMessage());
    }
}