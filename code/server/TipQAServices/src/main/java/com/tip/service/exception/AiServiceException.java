package com.tip.service.exception;

/**
 * Exception thrown when AI service operations fail
 * This exception represents errors specific to Azure OpenAI API interactions,
 * including network failures, API errors, and response processing issues.
 * 
 * @author Agent 4 - AI Integration Agent
 * @version 1.0
 * @since 2025-06-28
 */
public class AiServiceException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    /**
     * Error code for categorizing different types of AI service failures
     */
    private final String errorCode;

    /**
     * HTTP status code if applicable
     */
    private final Integer httpStatusCode;

    /**
     * Whether this error is potentially retryable
     */
    private final boolean retryable;

    /**
     * Constructor with message only
     * 
     * @param message error description
     */
    public AiServiceException(String message) {
        super(message);
        this.errorCode = "AI_SERVICE_ERROR";
        this.httpStatusCode = null;
        this.retryable = false;
    }

    /**
     * Constructor with message and cause
     * 
     * @param message error description
     * @param cause underlying cause
     */
    public AiServiceException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = "AI_SERVICE_ERROR";
        this.httpStatusCode = null;
        this.retryable = determineRetryability(cause);
    }

    /**
     * Constructor with full parameters
     * 
     * @param message error description
     * @param cause underlying cause
     * @param errorCode specific error code
     * @param httpStatusCode HTTP status code if applicable
     * @param retryable whether this error is retryable
     */
    public AiServiceException(String message, Throwable cause, String errorCode, 
                             Integer httpStatusCode, boolean retryable) {
        super(message, cause);
        this.errorCode = errorCode != null ? errorCode : "AI_SERVICE_ERROR";
        this.httpStatusCode = httpStatusCode;
        this.retryable = retryable;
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
     * Get the HTTP status code if applicable
     * 
     * @return HTTP status code or null
     */
    public Integer getHttpStatusCode() {
        return httpStatusCode;
    }

    /**
     * Check if this error is potentially retryable
     * 
     * @return true if retry may succeed
     */
    public boolean isRetryable() {
        return retryable;
    }

    /**
     * Static factory method for connection errors
     * 
     * @param message error description
     * @param cause underlying cause
     * @return AiServiceException with connection error details
     */
    public static AiServiceException connectionError(String message, Throwable cause) {
        return new AiServiceException(message, cause, "CONNECTION_ERROR", null, true);
    }

    /**
     * Static factory method for timeout errors
     * 
     * @param message error description
     * @param cause underlying cause
     * @return AiServiceException with timeout error details
     */
    public static AiServiceException timeoutError(String message, Throwable cause) {
        return new AiServiceException(message, cause, "TIMEOUT_ERROR", null, true);
    }

    /**
     * Static factory method for client errors (4xx)
     * 
     * @param message error description
     * @param httpStatus HTTP status code
     * @param responseBody response body if available
     * @return AiServiceException with client error details
     */
    public static AiServiceException clientError(String message, int httpStatus, String responseBody) {
        String fullMessage = message;
        if (responseBody != null && !responseBody.trim().isEmpty()) {
            fullMessage += " - Response: " + responseBody;
        }
        
        // 429 (rate limit) is retryable, others are not
        boolean retryable = httpStatus == 429;
        
        return new AiServiceException(fullMessage, null, "CLIENT_ERROR", httpStatus, retryable);
    }

    /**
     * Static factory method for server errors (5xx)
     * 
     * @param message error description
     * @param httpStatus HTTP status code
     * @param responseBody response body if available
     * @return AiServiceException with server error details
     */
    public static AiServiceException serverError(String message, int httpStatus, String responseBody) {
        String fullMessage = message;
        if (responseBody != null && !responseBody.trim().isEmpty()) {
            fullMessage += " - Response: " + responseBody;
        }
        
        return new AiServiceException(fullMessage, null, "SERVER_ERROR", httpStatus, true);
    }

    /**
     * Static factory method for response parsing errors
     * 
     * @param message error description
     * @param cause underlying cause
     * @param responseBody response body that failed to parse
     * @return AiServiceException with parsing error details
     */
    public static AiServiceException responseParsingError(String message, Throwable cause, String responseBody) {
        String fullMessage = message;
        if (responseBody != null && !responseBody.trim().isEmpty()) {
            fullMessage += " - Response: " + 
                (responseBody.length() > 500 ? responseBody.substring(0, 500) + "..." : responseBody);
        }
        
        return new AiServiceException(fullMessage, cause, "RESPONSE_PARSING_ERROR", null, false);
    }

    /**
     * Static factory method for configuration errors
     * 
     * @param message error description
     * @return AiServiceException with configuration error details
     */
    public static AiServiceException configurationError(String message) {
        return new AiServiceException(message, null, "CONFIGURATION_ERROR", null, false);
    }

    /**
     * Static factory method for authentication/authorization errors
     * 
     * @param message error description
     * @return AiServiceException with auth error details
     */
    public static AiServiceException authenticationError(String message) {
        return new AiServiceException(message, null, "AUTHENTICATION_ERROR", 401, false);
    }

    /**
     * Static factory method for quota/limit exceeded errors
     * 
     * @param message error description
     * @return AiServiceException with quota error details
     */
    public static AiServiceException quotaExceededError(String message) {
        return new AiServiceException(message, null, "QUOTA_EXCEEDED_ERROR", 429, true);
    }

    /**
     * Determine if an exception is potentially retryable based on its type
     * 
     * @param cause the underlying exception
     * @return true if the exception type suggests retry may succeed
     */
    private static boolean determineRetryability(Throwable cause) {
        if (cause == null) {
            return false;
        }

        String causeType = cause.getClass().getSimpleName().toLowerCase();
        String causeMessage = cause.getMessage() != null ? cause.getMessage().toLowerCase() : "";

        // Network-related exceptions are typically retryable
        if (causeType.contains("timeout") || causeType.contains("connection") ||
            causeType.contains("socket") || causeType.contains("network")) {
            return true;
        }

        // Specific error messages that suggest temporary issues
        if (causeMessage.contains("timeout") || causeMessage.contains("connection reset") ||
            causeMessage.contains("connection refused") || causeMessage.contains("network")) {
            return true;
        }

        return false;
    }

    @Override
    public String toString() {
        return String.format("AiServiceException{errorCode='%s', httpStatus=%d, retryable=%s, message='%s'}", 
                           errorCode, httpStatusCode, retryable, getMessage());
    }
}