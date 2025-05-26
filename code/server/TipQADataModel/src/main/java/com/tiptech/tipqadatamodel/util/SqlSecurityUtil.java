// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
/*
 * SQL Security Utility for preventing SQL injection attacks
 * Provides validation and sanitization for user-provided SQL queries
 * Shared utility for use across all TipQA modules
 */
package com.tiptech.tipqadatamodel.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Utility class for SQL security validation and sanitization
 * Helps prevent SQL injection attacks by validating user input
 */
public class SqlSecurityUtil {
    
    private static final Logger logger = LogManager.getLogger(SqlSecurityUtil.class);
    
    // Forbidden keywords that could be used for SQL injection or unauthorized operations
    private static final String[] FORBIDDEN_KEYWORDS = {
        "insert", "update", "delete", "drop", "create", "alter", 
        "truncate", "exec", "execute", "sp_", "xp_", "bcp", 
        "backup", "restore", "shutdown", "reconfigure", "--", "/*", "*/",
        "union", "script", "javascript", "vbscript", "onload", "onerror",
        "declare", "grant", "revoke", "deny", "bulk", "openrowset", 
        "opendatasource", "openquery", "openxml"
    };
    
    /**
     * Validates that the SQL query is safe for execution
     * Only allows SELECT statements and blocks dangerous patterns
     * 
     * @param querySQL the SQL query to validate
     * @return ValidationResult containing validation status and sanitized query
     */
    public static ValidationResult validateSelectQuery(String querySQL) {
        if (querySQL == null || querySQL.trim().isEmpty()) {
            logger.warn("Empty or null SQL query provided");
            return new ValidationResult(false, "Query cannot be empty", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Only allow SELECT statements
        if (!lowerCaseQuery.startsWith("select")) {
            logger.warn("Non-SELECT query attempted: {}", lowerCaseQuery.substring(0, Math.min(50, lowerCaseQuery.length())));
            return new ValidationResult(false, "Only SELECT queries are allowed", null);
        }
        
        // Check for forbidden keywords
        for (String keyword : FORBIDDEN_KEYWORDS) {
            if (lowerCaseQuery.contains(keyword)) {
                logger.warn("Forbidden keyword '{}' found in query", keyword);
                return new ValidationResult(false, "Query contains forbidden keyword: " + keyword, null);
            }
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*")) {
            logger.warn("Multiple statements detected in query");
            return new ValidationResult(false, "Multiple statements are not allowed", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            logger.warn("SQL injection pattern detected in query");
            return new ValidationResult(false, "Query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            logger.warn("Dangerous string pattern detected in query");
            return new ValidationResult(false, "Query contains dangerous string patterns", null);
        }
        
        logger.debug("Query validation successful");
        return new ValidationResult(true, "Query is valid", trimmedQuery);
    }
    
    /**
     * Checks for common SQL injection patterns
     */
    private static boolean containsSqlInjectionPatterns(String query) {
        return query.matches(".*['\"]\\s*;.*") || 
               query.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\band\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\bor\\s+['\"].*['\"]\\s*=\\s*['\"].*['\"].*") ||
               query.contains("'='") ||
               query.contains("\"=\"") ||
               query.matches(".*\\bunion\\s+select\\b.*") ||
               query.matches(".*'\\s*\\+\\s*'.*") ||
               query.matches(".*\"\\s*\\+\\s*\".*");
    }
    
    /**
     * Checks for dangerous string manipulation patterns
     */
    private static boolean containsDangerousStringPatterns(String query) {
        return query.contains("char(") ||
               query.contains("ascii(") ||
               query.contains("concat(") ||
               query.matches(".*0x[0-9a-f]+.*") ||
               query.contains("cast(") ||
               query.contains("convert(");
    }
    
    /**
     * Result class for validation operations
     */
    public static class ValidationResult {
        private final boolean valid;
        private final String message;
        private final String sanitizedQuery;
        
        public ValidationResult(boolean valid, String message, String sanitizedQuery) {
            this.valid = valid;
            this.message = message;
            this.sanitizedQuery = sanitizedQuery;
        }
        
        public boolean isValid() {
            return valid;
        }
        
        public String getMessage() {
            return message;
        }
        
        public String getSanitizedQuery() {
            return sanitizedQuery;
        }
    }
}