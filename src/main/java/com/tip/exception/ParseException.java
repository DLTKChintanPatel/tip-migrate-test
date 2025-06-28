package com.tip.exception;

/**
 * Exception thrown when AI response parsing fails.
 * This includes JSON parsing errors and format validation failures.
 */
public class ParseException extends Exception {
    
    private final int errorOffset;
    private final String rawContent;
    
    public ParseException(String message, int errorOffset) {
        super(message);
        this.errorOffset = errorOffset;
        this.rawContent = null;
    }
    
    public ParseException(String message, int errorOffset, Throwable cause) {
        super(message, cause);
        this.errorOffset = errorOffset;
        this.rawContent = null;
    }
    
    public ParseException(String message, int errorOffset, String rawContent) {
        super(message);
        this.errorOffset = errorOffset;
        this.rawContent = rawContent;
    }
    
    public ParseException(String message, int errorOffset, String rawContent, Throwable cause) {
        super(message, cause);
        this.errorOffset = errorOffset;
        this.rawContent = rawContent;
    }
    
    public int getErrorOffset() {
        return errorOffset;
    }
    
    public String getRawContent() {
        return rawContent;
    }
}