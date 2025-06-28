package com.tip.exception;

/**
 * Exception thrown when Azure OpenAI service encounters errors.
 * This includes HTTP errors, connection timeouts, rate limiting, and API response errors.
 */
public class AiServiceException extends RuntimeException {
    
    private final String errorCode;
    private final Integer httpStatus;
    
    public AiServiceException(String message) {
        super(message);
        this.errorCode = null;
        this.httpStatus = null;
    }
    
    public AiServiceException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = null;
        this.httpStatus = null;
    }
    
    public AiServiceException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
        this.httpStatus = null;
    }
    
    public AiServiceException(String message, String errorCode, Integer httpStatus) {
        super(message);
        this.errorCode = errorCode;
        this.httpStatus = httpStatus;
    }
    
    public AiServiceException(String message, String errorCode, Integer httpStatus, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
        this.httpStatus = httpStatus;
    }
    
    public String getErrorCode() {
        return errorCode;
    }
    
    public Integer getHttpStatus() {
        return httpStatus;
    }
    
    /**
     * Check if this is a retryable error (e.g., timeout, 5xx errors)
     */
    public boolean isRetryable() {
        if (httpStatus == null) {
            return false;
        }
        
        // Retry on server errors (5xx) and some client errors
        return (httpStatus >= 500 && httpStatus < 600) || 
               httpStatus == 408 || // Request Timeout
               httpStatus == 429;   // Too Many Requests
    }
    
    /**
     * Check if this is a rate limiting error
     */
    public boolean isRateLimited() {
        return httpStatus != null && httpStatus == 429;
    }
    
    /**
     * Check if this is an authentication/authorization error
     */
    public boolean isAuthError() {
        return httpStatus != null && (httpStatus == 401 || httpStatus == 403);
    }
}