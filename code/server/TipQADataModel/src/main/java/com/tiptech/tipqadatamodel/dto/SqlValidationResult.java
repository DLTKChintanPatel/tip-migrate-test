// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
/*
 * Validation result class for SQL security operations
 * Encapsulates validation status, messages, and sanitized content
 * Shared Valdation result class for use across all TipQA modules
 */
package com.tiptech.tipqadatamodel.dto;

/**
 * Sql Validation Result class for validation of Sql operations that holds validation results including status, message, and sanitized query
 */
public class SqlValidationResult {
    private final boolean valid;
    private final String message;
    private final String sanitizedQuery;
    
    /**
     * Creates a new SqlValidationResult
     * 
     * @param valid whether the validation passed
     * @param message validation message (error message if invalid, success message if valid)
     * @param sanitizedQuery the sanitized query string (null if validation failed)
     */
    public SqlValidationResult(boolean valid, String message, String sanitizedQuery) {
        this.valid = valid;
        this.message = message;
        this.sanitizedQuery = sanitizedQuery;
    }
    
    /**
     * @return true if validation passed, false otherwise
     */
    public boolean isValid() {
        return valid;
    }
    
    /**
     * @return validation message
     */
    public String getMessage() {
        return message;
    }
    
    /**
     * @return sanitized query string, or null if validation failed
     */
    public String getSanitizedQuery() {
        return sanitizedQuery;
    }
    
    @Override
    public String toString() {
        return String.format("SqlValidationResult{valid=%s, message='%s', sanitizedQuery='%s'}",
                           valid, message, sanitizedQuery);
    }
}