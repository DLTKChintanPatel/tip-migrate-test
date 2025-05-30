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
    
    // Forbidden keywords specifically for INSERT queries (excluding legitimate INSERT operations)
    private static final String[] FORBIDDEN_INSERT_KEYWORDS = {
        "update", "delete", "drop", "create", "alter", 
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
     * Validates that the SQL INSERT query is safe for execution
     * Allows INSERT statements and Oracle BEGIN/END blocks containing INSERT statements
     * Blocks dangerous patterns and unauthorized operations
     * 
     * @param querySQL the SQL INSERT query to validate
     * @return ValidationResult containing validation status and sanitized query
     */
    public static SqlValidationResult validateInsertQuery(String querySQL) {
        if (querySQL == null || querySQL.trim().isEmpty()) {
            logger.warn("Empty or null SQL INSERT query provided");
            return new SqlValidationResult(false, "INSERT query cannot be empty", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Allow INSERT statements and Oracle BEGIN/END blocks
        boolean isValidInsertStart = lowerCaseQuery.startsWith("insert") || 
                                   (lowerCaseQuery.startsWith("begin") && 
                                    lowerCaseQuery.contains("insert into"));
        
        if (!isValidInsertStart) {
            logger.warn("Non-INSERT query attempted: {}", lowerCaseQuery.substring(0, Math.min(50, lowerCaseQuery.length())));
            return new SqlValidationResult(false, "Only INSERT queries and Oracle BEGIN/END blocks with INSERT are allowed", null);
        }
        
        // For Oracle BEGIN/END blocks, validate they contain only INSERT and RETURNING clauses
        if (lowerCaseQuery.startsWith("begin")) {
            if (!isValidOracleInsertBlock(lowerCaseQuery)) {
                logger.warn("Invalid Oracle BEGIN/END block structure");
                return new SqlValidationResult(false, "Oracle BEGIN/END block contains unauthorized operations", null);
            }
        }
        
        // Check for forbidden keywords with context awareness for INSERT queries
        if (containsForbiddenInsertKeywords(lowerCaseQuery)) {
            logger.warn("Forbidden keyword found in INSERT query");
            return new SqlValidationResult(false, "INSERT query contains forbidden operations", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace, except for Oracle END;)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*") && !lowerCaseQuery.matches(".*insert.*returning.*into.*end;?\\s*$")) {
            logger.warn("Multiple statements detected in INSERT query");
            return new SqlValidationResult(false, "Multiple statements are not allowed in INSERT queries", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            logger.warn("SQL injection pattern detected in INSERT query");
            return new SqlValidationResult(false, "INSERT query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            logger.warn("Dangerous string pattern detected in INSERT query");
            return new SqlValidationResult(false, "INSERT query contains dangerous string patterns", null);
        }
        
        logger.debug("INSERT query validation successful");
        return new SqlValidationResult(true, "INSERT query is valid", trimmedQuery);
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
    
    /**
     * Checks for forbidden keywords specifically for INSERT queries
     */
    private static boolean containsForbiddenInsertKeywords(String query) {
        for (String keyword : FORBIDDEN_INSERT_KEYWORDS) {
            if (isKeywordInDangerousInsertContext(query, keyword)) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Checks if a keyword appears in a potentially dangerous context for INSERT queries
     */
    private static boolean isKeywordInDangerousInsertContext(String query, String keyword) {
        switch (keyword.toLowerCase()) {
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
     * Validates Oracle BEGIN/END block structure for INSERT operations
     */
    private static boolean isValidOracleInsertBlock(String query) {
        // Remove comments and normalize whitespace
        String cleanQuery = query.replaceAll("/\\*.*?\\*/", "").replaceAll("--.*", "").replaceAll("\\s+", " ").trim();
        
        // Must start with BEGIN and end with END
        if (!cleanQuery.startsWith("begin") || !cleanQuery.matches(".*end;?\\s*$")) {
            return false;
        }
        
        // Extract content between BEGIN and END
        String beginEndContent = cleanQuery.substring(5); // Remove "begin"
        if (beginEndContent.endsWith("end;")) {
            beginEndContent = beginEndContent.substring(0, beginEndContent.length() - 4); // Remove "end;"
        } else if (beginEndContent.endsWith("end")) {
            beginEndContent = beginEndContent.substring(0, beginEndContent.length() - 3); // Remove "end"
        }
        beginEndContent = beginEndContent.trim();
        
        // The first statement after BEGIN must be INSERT INTO
        if (!beginEndContent.matches("^insert\\s+into\\s+\\w+.*")) {
            return false;
        }
        
        // Validate the structure more strictly - allow INSERT with VALUES or SELECT
        // Pattern 1: INSERT INTO table_name VALUES (...) [RETURNING column INTO :variable]
        String valuesPattern = "^insert\\s+into\\s+\\w+(?:\\s*\\([^)]*\\))?\\s+values\\s*\\([^)]*\\)" +
                              "(?:\\s+returning\\s+\\w+\\s+into\\s+:\\w+)?\\s*;?$";
        
        // Pattern 2: INSERT INTO table_name [(columns)] SELECT ... [RETURNING column INTO :variable]
        String selectPattern = "^insert\\s+into\\s+\\w+(?:\\s*\\([^)]*\\))?\\s+select\\s+.*" +
                              "(?:\\s+returning\\s+\\w+\\s+into\\s+:\\w+)?\\s*;?$";
        
        if (!beginEndContent.matches(valuesPattern) && !beginEndContent.matches(selectPattern)) {
            // Also allow the parameterized version with ? placeholders for VALUES
            String parameterizedValuesPattern = "^insert\\s+into\\s+\\w+(?:\\s*\\([^)]*\\))?\\s+values\\s*\\([?\\s,]*\\)" +
                                              "(?:\\s+returning\\s+\\w+\\s+into\\s+:\\w+)?\\s*;?$";
            if (!beginEndContent.matches(parameterizedValuesPattern)) {
                return false;
            }
        }
        
        // If it's a SELECT-based INSERT, validate the SELECT part is safe
        if (beginEndContent.matches(".*\\bselect\\b.*")) {
            String selectPart = beginEndContent.replaceFirst("^insert\\s+into\\s+\\w+(?:\\s*\\([^)]*\\))?\\s+", "");
            selectPart = selectPart.replaceAll("(?:\\s+returning\\s+\\w+\\s+into\\s+:\\w+)?\\s*;?$", "");

            // Validate the SELECT part using our existing validateSelectQuery method
            SqlValidationResult selectResult = validateSelectQuery(selectPart.trim());
            if (!selectResult.isValid()) {
                return false;
            }
        }
        
        return true;
    }
    
}