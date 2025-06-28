package com.tip.service.nls;

/**
 * Exception thrown when NLS (Natural Language Search) processing fails
 * 
 * This is the general exception for NLS processing errors that occur
 * during query processing, AI interaction, or result conversion.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
public class NlsProcessingException extends RuntimeException {
    
    private static final long serialVersionUID = 1L;
    
    private final String errorCode;
    private final String userMessage;
    
    /**
     * Constructor with message
     * @param message the error message
     */
    public NlsProcessingException(String message) {
        super(message);
        this.errorCode = "NLS_PROCESSING_ERROR";
        this.userMessage = "Natural language search processing failed. Please try again.";
    }
    
    /**
     * Constructor with message and cause
     * @param message the error message
     * @param cause the underlying cause
     */
    public NlsProcessingException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = "NLS_PROCESSING_ERROR";
        this.userMessage = "Natural language search processing failed. Please try again.";
    }
    
    /**
     * Constructor with message, cause, and error code
     * @param message the error message
     * @param cause the underlying cause
     * @param errorCode the specific error code
     */
    public NlsProcessingException(String message, Throwable cause, String errorCode) {
        super(message, cause);
        this.errorCode = errorCode;
        this.userMessage = "Natural language search processing failed. Please try again.";
    }
    
    /**
     * Constructor with complete error information
     * @param message the technical error message
     * @param cause the underlying cause
     * @param errorCode the specific error code
     * @param userMessage the user-friendly error message
     */
    public NlsProcessingException(String message, Throwable cause, String errorCode, String userMessage) {
        super(message, cause);
        this.errorCode = errorCode;
        this.userMessage = userMessage;
    }
    
    /**
     * Get the error code
     * @return error code
     */
    public String getErrorCode() {
        return errorCode;
    }
    
    /**
     * Get the user-friendly error message
     * @return user message
     */
    public String getUserMessage() {
        return userMessage;
    }
    
    /**
     * Create exception for parsing errors
     * @param cause the parsing exception
     * @return NlsProcessingException
     */
    public static NlsProcessingException parseError(Throwable cause) {
        return new NlsProcessingException(
            "Failed to parse AI response: " + cause.getMessage(),
            cause,
            "NLS_PARSE_ERROR",
            "Unable to understand the search query. Please try rephrasing your question."
        );
    }
    
    /**
     * Create exception for validation errors
     * @param validationMessage the validation error
     * @return NlsProcessingException
     */
    public static NlsProcessingException validationError(String validationMessage) {
        return new NlsProcessingException(
            "Validation failed: " + validationMessage,
            null,
            "NLS_VALIDATION_ERROR",
            "The search query contains invalid parameters: " + validationMessage
        );
    }
    
    /**
     * Create exception for module configuration errors
     * @param moduleType the module type
     * @return NlsProcessingException
     */
    public static NlsProcessingException moduleNotSupported(String moduleType) {
        return new NlsProcessingException(
            "Module not supported: " + moduleType,
            null,
            "NLS_MODULE_NOT_SUPPORTED",
            "Natural language search is not available for this module."
        );
    }
    
    /**
     * Create exception for timeout errors
     * @return NlsProcessingException
     */
    public static NlsProcessingException timeout() {
        return new NlsProcessingException(
            "NLS processing timeout",
            null,
            "NLS_TIMEOUT",
            "Search request timed out. Please try a simpler query."
        );
    }
    
    /**
     * Create exception for rate limiting
     * @param limit the rate limit
     * @return NlsProcessingException
     */
    public static NlsProcessingException rateLimitExceeded(int limit) {
        return new NlsProcessingException(
            "Rate limit exceeded: " + limit + " queries per hour",
            null,
            "NLS_RATE_LIMIT_EXCEEDED",
            "You have exceeded the maximum number of searches allowed per hour. Please try again later."
        );
    }
}