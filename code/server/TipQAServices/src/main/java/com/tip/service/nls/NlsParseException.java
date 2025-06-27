package com.tip.service.nls;

/**
 * Exception thrown when parsing NLS AI responses fails
 * 
 * This exception is specifically for errors that occur when parsing
 * or validating AI-generated JSON responses.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
public class NlsParseException extends Exception {
    
    private static final long serialVersionUID = 1L;
    
    private final String errorCode;
    private final String userMessage;
    private final String originalResponse;
    private final int errorOffset;
    
    /**
     * Constructor with message and offset (compatible with ParseException)
     * @param message the error message
     * @param errorOffset the character offset where parsing failed
     */
    public NlsParseException(String message, int errorOffset) {
        super(message);
        this.errorCode = "NLS_PARSE_ERROR";
        this.userMessage = "Unable to understand the search query. Please try rephrasing.";
        this.originalResponse = null;
        this.errorOffset = errorOffset;
    }
    
    /**
     * Constructor with complete error information
     * @param message the technical error message
     * @param errorOffset the character offset where parsing failed
     * @param originalResponse the original AI response that failed to parse
     * @param userMessage the user-friendly error message
     */
    public NlsParseException(String message, int errorOffset, String originalResponse, String userMessage) {
        super(message);
        this.errorCode = "NLS_PARSE_ERROR";
        this.userMessage = userMessage;
        this.originalResponse = originalResponse;
        this.errorOffset = errorOffset;
    }
    
    /**
     * Constructor with message, offset, and cause
     * @param message the error message
     * @param errorOffset the character offset where parsing failed
     * @param cause the underlying cause
     */
    public NlsParseException(String message, int errorOffset, Throwable cause) {
        super(message, cause);
        this.errorCode = "NLS_PARSE_ERROR";
        this.userMessage = "Unable to understand the search query. Please try rephrasing.";
        this.originalResponse = null;
        this.errorOffset = errorOffset;
    }
    
    /**
     * Constructor with all parameters
     * @param message the technical error message
     * @param errorOffset the character offset where parsing failed
     * @param cause the underlying cause
     * @param errorCode the specific error code
     * @param userMessage the user-friendly error message
     * @param originalResponse the original AI response
     */
    public NlsParseException(String message, int errorOffset, Throwable cause, 
                           String errorCode, String userMessage, String originalResponse) {
        super(message, cause);
        this.errorCode = errorCode;
        this.userMessage = userMessage;
        this.originalResponse = originalResponse;
        this.errorOffset = errorOffset;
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
     * Get the original AI response that failed to parse
     * @return original response or null if not available
     */
    public String getOriginalResponse() {
        return originalResponse;
    }
    
    /**
     * Get the character offset where parsing failed
     * @return error offset
     */
    public int getErrorOffset() {
        return errorOffset;
    }
    
    /**
     * Get a truncated version of the original response for logging
     * @param maxLength maximum length
     * @return truncated response
     */
    public String getTruncatedResponse(int maxLength) {
        if (originalResponse == null) {
            return null;
        }
        if (originalResponse.length() <= maxLength) {
            return originalResponse;
        }
        return originalResponse.substring(0, maxLength - 3) + "...";
    }
    
    /**
     * Create exception for JSON parsing errors
     * @param originalResponse the response that failed to parse
     * @param cause the JSON parsing exception
     * @return NlsParseException
     */
    public static NlsParseException jsonParseError(String originalResponse, Throwable cause) {
        return new NlsParseException(
            "Failed to parse AI response as JSON: " + cause.getMessage(),
            0,
            cause,
            "NLS_JSON_PARSE_ERROR",
            "The AI response was not in the expected format. Please try rephrasing your question.",
            originalResponse
        );
    }
    
    /**
     * Create exception for invalid field errors
     * @param fieldName the invalid field name
     * @param originalResponse the response containing the invalid field
     * @return NlsParseException
     */
    public static NlsParseException invalidField(String fieldName, String originalResponse) {
        return new NlsParseException(
            "AI response contains invalid field: " + fieldName,
            0,
            null,
            "NLS_INVALID_FIELD",
            "The search contains an unrecognized field. Please check your query and try again.",
            originalResponse
        );
    }
    
    /**
     * Create exception for invalid operator errors
     * @param operator the invalid operator
     * @param fieldName the field name where the operator was used
     * @param originalResponse the response containing the invalid operator
     * @return NlsParseException
     */
    public static NlsParseException invalidOperator(String operator, String fieldName, String originalResponse) {
        return new NlsParseException(
            "AI response contains invalid operator '" + operator + "' for field '" + fieldName + "'",
            0,
            null,
            "NLS_INVALID_OPERATOR",
            "The search contains an unsupported operation. Please try rephrasing your query.",
            originalResponse
        );
    }
    
    /**
     * Create exception for empty response
     * @param originalResponse the empty or whitespace-only response
     * @return NlsParseException
     */
    public static NlsParseException emptyResponse(String originalResponse) {
        return new NlsParseException(
            "AI response is empty or contains only whitespace",
            0,
            null,
            "NLS_EMPTY_RESPONSE",
            "No search parameters could be extracted from your query. Please try being more specific.",
            originalResponse
        );
    }
    
    /**
     * Create exception for malformed JSON structure
     * @param expectedStructure description of expected structure
     * @param originalResponse the malformed response
     * @return NlsParseException
     */
    public static NlsParseException malformedStructure(String expectedStructure, String originalResponse) {
        return new NlsParseException(
            "AI response structure is malformed. Expected: " + expectedStructure,
            0,
            null,
            "NLS_MALFORMED_STRUCTURE",
            "The AI response format was unexpected. Please try rephrasing your question.",
            originalResponse
        );
    }
    
    /**
     * Create exception for validation errors
     * @param validationError the validation error message
     * @param originalResponse the response that failed validation
     * @return NlsParseException
     */
    public static NlsParseException validationError(String validationError, String originalResponse) {
        return new NlsParseException(
            "AI response validation failed: " + validationError,
            0,
            null,
            "NLS_VALIDATION_ERROR",
            "The search parameters are invalid: " + validationError,
            originalResponse
        );
    }
    
    /**
     * Create exception for unexpected content
     * @param description description of what was unexpected
     * @param originalResponse the response with unexpected content
     * @return NlsParseException
     */
    public static NlsParseException unexpectedContent(String description, String originalResponse) {
        return new NlsParseException(
            "AI response contains unexpected content: " + description,
            0,
            null,
            "NLS_UNEXPECTED_CONTENT",
            "The AI response contained unexpected content. Please try rephrasing your question.",
            originalResponse
        );
    }
    
    /**
     * Get a detailed error message including context
     * @return detailed error message
     */
    public String getDetailedMessage() {
        StringBuilder detail = new StringBuilder();
        detail.append("Parse Error: ").append(getMessage()).append("\n");
        detail.append("Error Code: ").append(errorCode).append("\n");
        detail.append("Error Offset: ").append(errorOffset).append("\n");
        
        if (originalResponse != null) {
            detail.append("Original Response: ").append(getTruncatedResponse(200)).append("\n");
        }
        
        if (getCause() != null) {
            detail.append("Underlying Cause: ").append(getCause().getMessage()).append("\n");
        }
        
        return detail.toString();
    }
    
    @Override
    public String toString() {
        return "NlsParseException{" +
                "errorCode='" + errorCode + '\'' +
                ", errorOffset=" + errorOffset +
                ", userMessage='" + userMessage + '\'' +
                ", message='" + getMessage() + '\'' +
                ", hasOriginalResponse=" + (originalResponse != null) +
                '}';
    }
}