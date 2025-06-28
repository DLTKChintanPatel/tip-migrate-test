package com.tip.exception;

/**
 * Exception thrown when AI response parsing fails.
 * This includes JSON parsing errors, schema validation errors, and content format errors.
 */
public class NlsParseException extends Exception {
    
    private final String rawContent;
    private final String expectedFormat;
    private final int errorOffset;
    
    public NlsParseException(String message) {
        super(message);
        this.rawContent = null;
        this.expectedFormat = null;
        this.errorOffset = 0;
    }
    
    public NlsParseException(String message, int errorOffset) {
        super(message);
        this.rawContent = null;
        this.expectedFormat = null;
        this.errorOffset = errorOffset;
    }
    
    public NlsParseException(String message, String rawContent) {
        super(message);
        this.rawContent = rawContent;
        this.expectedFormat = null;
        this.errorOffset = 0;
    }
    
    public NlsParseException(String message, String rawContent, String expectedFormat) {
        super(message);
        this.rawContent = rawContent;
        this.expectedFormat = expectedFormat;
        this.errorOffset = 0;
    }
    
    public NlsParseException(String message, String rawContent, String expectedFormat, int errorOffset) {
        super(message);
        this.rawContent = rawContent;
        this.expectedFormat = expectedFormat;
        this.errorOffset = errorOffset;
    }
    
    public NlsParseException(String message, Throwable cause) {
        super(message, cause);
        this.rawContent = null;
        this.expectedFormat = null;
        this.errorOffset = 0;
    }
    
    public NlsParseException(String message, String rawContent, Throwable cause) {
        super(message, cause);
        this.rawContent = rawContent;
        this.expectedFormat = null;
        this.errorOffset = 0;
    }
    
    public String getRawContent() {
        return rawContent;
    }
    
    public String getExpectedFormat() {
        return expectedFormat;
    }
    
    public int getErrorOffset() {
        return errorOffset;
    }
    
    /**
     * Create a JSON parsing error
     */
    public static NlsParseException jsonError(String message, String rawContent, Throwable cause) {
        return new NlsParseException("JSON parsing failed: " + message, rawContent, "JSON", cause);
    }
    
    /**
     * Create a schema validation error
     */
    public static NlsParseException schemaError(String message, String rawContent) {
        return new NlsParseException("Schema validation failed: " + message, rawContent, "Valid JSON Schema");
    }
    
    /**
     * Create a content format error
     */
    public static NlsParseException formatError(String message, String rawContent, String expectedFormat) {
        return new NlsParseException("Content format error: " + message, rawContent, expectedFormat);
    }
    
    /**
     * Get user-friendly error message
     */
    public String getUserMessage() {
        if (rawContent != null && rawContent.length() > 100) {
            return "Failed to parse AI response. The response format was unexpected.";
        }
        return "Failed to parse AI response: " + getMessage();
    }
}