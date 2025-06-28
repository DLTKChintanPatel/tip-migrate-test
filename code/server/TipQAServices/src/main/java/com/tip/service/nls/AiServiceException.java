package com.tip.service.nls;

/**
 * Exception thrown when AI service operations fail
 * 
 * This exception is specifically for Azure OpenAI service errors including
 * network issues, authentication problems, service unavailability, etc.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
public class AiServiceException extends RuntimeException {
    
    private static final long serialVersionUID = 1L;
    
    private final String errorCode;
    private final String userMessage;
    private final Integer httpStatusCode;
    
    /**
     * Constructor with message
     * @param message the error message
     */
    public AiServiceException(String message) {
        super(message);
        this.errorCode = "AI_SERVICE_ERROR";
        this.userMessage = "AI service is temporarily unavailable. Please try again.";
        this.httpStatusCode = null;
    }
    
    /**
     * Constructor with message and cause
     * @param message the error message
     * @param cause the underlying cause
     */
    public AiServiceException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = "AI_SERVICE_ERROR";
        this.userMessage = "AI service is temporarily unavailable. Please try again.";
        this.httpStatusCode = null;
    }
    
    /**
     * Constructor with complete error information
     * @param message the technical error message
     * @param cause the underlying cause
     * @param errorCode the specific error code
     * @param userMessage the user-friendly error message
     * @param httpStatusCode the HTTP status code from the service
     */
    public AiServiceException(String message, Throwable cause, String errorCode, String userMessage, Integer httpStatusCode) {
        super(message, cause);
        this.errorCode = errorCode;
        this.userMessage = userMessage;
        this.httpStatusCode = httpStatusCode;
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
     * Get the HTTP status code if available
     * @return HTTP status code or null
     */
    public Integer getHttpStatusCode() {
        return httpStatusCode;
    }
    
    /**
     * Check if this is a client error (4xx)
     * @return true if client error
     */
    public boolean isClientError() {
        return httpStatusCode != null && httpStatusCode >= 400 && httpStatusCode < 500;
    }
    
    /**
     * Check if this is a server error (5xx)
     * @return true if server error
     */
    public boolean isServerError() {
        return httpStatusCode != null && httpStatusCode >= 500;
    }
    
    /**
     * Check if this is a retryable error
     * @return true if the operation should be retried
     */
    public boolean isRetryable() {
        // Server errors and certain client errors are retryable
        return isServerError() || 
               (httpStatusCode != null && (httpStatusCode == 429 || httpStatusCode == 408));
    }
    
    /**
     * Create exception for authentication errors
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException authenticationError(Throwable cause) {
        return new AiServiceException(
            "AI service authentication failed: " + (cause != null ? cause.getMessage() : "Invalid credentials"),
            cause,
            "AI_AUTHENTICATION_ERROR",
            "AI service authentication failed. Please contact support.",
            401
        );
    }
    
    /**
     * Create exception for rate limiting
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException rateLimited(Throwable cause) {
        return new AiServiceException(
            "AI service rate limit exceeded: " + (cause != null ? cause.getMessage() : "Too many requests"),
            cause,
            "AI_RATE_LIMITED",
            "AI service is experiencing high demand. Please try again in a few minutes.",
            429
        );
    }
    
    /**
     * Create exception for service unavailable
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException serviceUnavailable(Throwable cause) {
        return new AiServiceException(
            "AI service is unavailable: " + (cause != null ? cause.getMessage() : "Service down"),
            cause,
            "AI_SERVICE_UNAVAILABLE",
            "AI service is temporarily unavailable. Please try again later.",
            503
        );
    }
    
    /**
     * Create exception for timeout errors
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException timeout(Throwable cause) {
        return new AiServiceException(
            "AI service request timed out: " + (cause != null ? cause.getMessage() : "Request timeout"),
            cause,
            "AI_TIMEOUT",
            "AI service request timed out. Please try again with a simpler query.",
            408
        );
    }
    
    /**
     * Create exception for network errors
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException networkError(Throwable cause) {
        return new AiServiceException(
            "AI service network error: " + (cause != null ? cause.getMessage() : "Network failure"),
            cause,
            "AI_NETWORK_ERROR",
            "Unable to connect to AI service. Please check your connection and try again.",
            null
        );
    }
    
    /**
     * Create exception for content filtering
     * @param reason the filtering reason
     * @return AiServiceException
     */
    public static AiServiceException contentFiltered(String reason) {
        return new AiServiceException(
            "AI service filtered content: " + reason,
            null,
            "AI_CONTENT_FILTERED",
            "Your query was filtered by content policy. Please rephrase your question.",
            400
        );
    }
    
    /**
     * Create exception for quota exceeded
     * @return AiServiceException
     */
    public static AiServiceException quotaExceeded() {
        return new AiServiceException(
            "AI service quota exceeded",
            null,
            "AI_QUOTA_EXCEEDED",
            "AI service usage quota has been exceeded. Please contact support.",
            429
        );
    }
    
    /**
     * Create exception for invalid request
     * @param reason the validation reason
     * @return AiServiceException
     */
    public static AiServiceException invalidRequest(String reason) {
        return new AiServiceException(
            "AI service request invalid: " + reason,
            null,
            "AI_INVALID_REQUEST",
            "Invalid request to AI service: " + reason,
            400
        );
    }
    
    /**
     * Create exception for response parsing errors
     * @param cause the parsing error
     * @return AiServiceException
     */
    public static AiServiceException responseParseError(Throwable cause) {
        return new AiServiceException(
            "Failed to parse AI service response: " + (cause != null ? cause.getMessage() : "Parse error"),
            cause,
            "AI_RESPONSE_PARSE_ERROR",
            "Received invalid response from AI service. Please try again.",
            null
        );
    }
    
    /**
     * Create exception from HTTP status code
     * @param statusCode the HTTP status code
     * @param responseBody the response body
     * @param cause the underlying cause
     * @return AiServiceException
     */
    public static AiServiceException fromHttpStatus(int statusCode, String responseBody, Throwable cause) {
        String message = "AI service HTTP error " + statusCode;
        if (responseBody != null && !responseBody.isEmpty()) {
            message += ": " + responseBody;
        }
        
        String userMessage;
        String errorCode;
        
        switch (statusCode) {
            case 400:
                errorCode = "AI_BAD_REQUEST";
                userMessage = "Invalid search query. Please try rephrasing your question.";
                break;
            case 401:
                errorCode = "AI_UNAUTHORIZED";
                userMessage = "AI service authentication failed. Please contact support.";
                break;
            case 403:
                errorCode = "AI_FORBIDDEN";
                userMessage = "Access to AI service is forbidden. Please contact support.";
                break;
            case 404:
                errorCode = "AI_NOT_FOUND";
                userMessage = "AI service endpoint not found. Please contact support.";
                break;
            case 408:
                errorCode = "AI_TIMEOUT";
                userMessage = "AI service request timed out. Please try again.";
                break;
            case 429:
                errorCode = "AI_RATE_LIMITED";
                userMessage = "AI service is experiencing high demand. Please try again later.";
                break;
            case 500:
                errorCode = "AI_INTERNAL_ERROR";
                userMessage = "AI service is experiencing internal problems. Please try again later.";
                break;
            case 502:
                errorCode = "AI_BAD_GATEWAY";
                userMessage = "AI service gateway error. Please try again later.";
                break;
            case 503:
                errorCode = "AI_SERVICE_UNAVAILABLE";
                userMessage = "AI service is temporarily unavailable. Please try again later.";
                break;
            case 504:
                errorCode = "AI_GATEWAY_TIMEOUT";
                userMessage = "AI service gateway timeout. Please try again later.";
                break;
            default:
                errorCode = "AI_HTTP_ERROR";
                userMessage = "AI service returned an unexpected error. Please try again.";
        }
        
        return new AiServiceException(message, cause, errorCode, userMessage, statusCode);
    }
}