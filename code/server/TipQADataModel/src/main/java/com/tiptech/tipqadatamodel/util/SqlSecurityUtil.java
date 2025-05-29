// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
/*
 * SQL Security Utility for preventing SQL injection attacks
 * Provides validation and sanitization for user-provided SQL queries
 * Shared utility for use across all TipQA modules
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Utility class for SQL security validation and sanitization
 * Helps prevent SQL injection attacks by validating user input
 */
public class SqlSecurityUtil {
    
    private static final Logger logger = LogManager.getLogger(SqlSecurityUtil.class);
    
    // Forbidden keywords that could be used for SQL injection or unauthorized operations
    // Removed 'union' and 'declare' to allow legitimate SQL constructs like UNION and CTEs
    private static final String[] FORBIDDEN_KEYWORDS = {
        "insert", "update", "delete", "drop", "create", "alter", 
        "truncate", "exec", "execute", "sp_", "xp_", "bcp", 
        "backup", "restore", "shutdown", "reconfigure", "--", "/*", "*/",
        "script", "javascript", "vbscript", "onload", "onerror",
        "grant", "revoke", "deny", "bulk", "openrowset", 
        "opendatasource", "openquery", "openxml"
    };
    
    /**
     * Validates that the SQL query is safe for execution
     * Only allows SELECT statements and blocks dangerous patterns
     * 
     * @param querySQL the SQL query to validate
     * @return ValidationResult containing validation status and sanitized query
     */
    public static SqlValidationResult validateSelectQuery(String querySQL) {
        if (querySQL == null || querySQL.trim().isEmpty()) {
            logger.warn("Empty or null SQL query provided");
            return new SqlValidationResult(false, "Query cannot be empty", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Only allow SELECT statements and CTEs (which start with WITH)
        if (!lowerCaseQuery.startsWith("select") && !lowerCaseQuery.startsWith("with")) {
            logger.warn("Non-SELECT/CTE query attempted: {}", lowerCaseQuery.substring(0, Math.min(50, lowerCaseQuery.length())));
            return new SqlValidationResult(false, "Only SELECT queries and CTEs are allowed", null);
        }
        
        // Check for forbidden keywords with context awareness
        if (containsForbiddenKeywords(lowerCaseQuery)) {
            logger.warn("Forbidden keyword found in query");
            return new SqlValidationResult(false, "Query contains forbidden operations", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*")) {
            logger.warn("Multiple statements detected in query");
            return new SqlValidationResult(false, "Multiple statements are not allowed", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            logger.warn("SQL injection pattern detected in query");
            return new SqlValidationResult(false, "Query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            logger.warn("Dangerous string pattern detected in query");
            return new SqlValidationResult(false, "Query contains dangerous string patterns", null);
        }
        
        logger.debug("Query validation successful");
        return new SqlValidationResult(true, "Query is valid", trimmedQuery);
    }
    
    /**
     * Checks for forbidden keywords with better context awareness
     */
    private static boolean containsForbiddenKeywords(String query) {
        for (String keyword : FORBIDDEN_KEYWORDS) {
            if (isKeywordInDangerousContext(query, keyword)) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Checks if a keyword appears in a potentially dangerous context
     * This method distinguishes between keywords used as SQL commands vs. table/column names
     */
    private static boolean isKeywordInDangerousContext(String query, String keyword) {
        // Simple approach: Check for specific dangerous patterns rather than blanket keyword blocking
        
        switch (keyword.toLowerCase()) {
            case "insert":
                return query.matches(".*\\binsert\\s+into\\b.*");
            case "update":
                return query.matches(".*\\bupdate\\s+\\w+\\s+set\\b.*");
            case "delete":
                return query.matches(".*\\bdelete\\s+from\\b.*");
            case "drop":
                return query.matches(".*\\bdrop\\s+(table|database|index|view)\\b.*");
            case "create":
                return query.matches(".*\\bcreate\\s+(table|database|index|view|procedure|function)\\b.*");
            case "alter":
                return query.matches(".*\\balter\\s+(table|database)\\b.*");
            case "truncate":
                return query.matches(".*\\btruncate\\s+table\\b.*");
            case "exec":
            case "execute":
                return query.matches(".*\\b(exec|execute)\\s+\\w+.*");
            default:
                // For other keywords, use simple contains check
                return query.contains(keyword);
        }
    }
    
    /**
     * Checks for common SQL injection patterns
     * Updated to be more permissive of legitimate UNION queries
     */
    private static boolean containsSqlInjectionPatterns(String query) {
        return query.matches(".*['\"]\\s*;.*") || 
               query.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\band\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\bor\\s+['\"].*['\"]\\s*=\\s*['\"].*['\"].*") ||
               query.contains("'='") ||
               query.contains("\"=\"") ||
               // More specific UNION injection pattern - looks for suspicious UNION usage
               query.matches(".*\\bunion\\s+select\\s+[0-9',\\s]+.*") ||
               query.matches(".*'\\s*\\+\\s*'.*") ||
               query.matches(".*\"\\s*\\+\\s*\".*");
    }
    
    /**
     * Checks for dangerous string manipulation patterns
     * Updated to allow legitimate CAST and CONVERT usage
     */
    private static boolean containsDangerousStringPatterns(String query) {
        // Check for dangerous CHAR() function calls (but allow varchar, nchar, etc.)
        return query.matches(".*\\bchar\\s*\\(\\s*[0-9]+\\s*\\).*") ||
               query.contains("ascii(") ||
               // Allow CONCAT as it's commonly used in legitimate queries
               // query.contains("concat(") ||
               // Only flag long hex strings that might be used for obfuscation
               query.matches(".*0x[0-9a-f]{8,}.*") ||
               // Check for suspicious CAST/CONVERT patterns with hex that might be used for obfuscation
               query.matches(".*cast\\s*\\(\\s*0x[0-9a-f]+.*") ||
               query.matches(".*convert\\s*\\(\\s*.*char.*0x[0-9a-f]+.*");
    }
}