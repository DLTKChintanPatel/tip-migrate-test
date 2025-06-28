package com.tip.exception;

/**
 * Exception thrown when AI service operations fail.
 * This includes Azure OpenAI API errors, network failures, and response processing errors.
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
     * Check if this is a retryable error
     */
    public boolean isRetryable() {
        if (httpStatus == null) {
            return false;
        }
        // Retry on server errors and some client errors
        return httpStatus >= 500 || httpStatus == 429 || httpStatus == 408;
    }
}