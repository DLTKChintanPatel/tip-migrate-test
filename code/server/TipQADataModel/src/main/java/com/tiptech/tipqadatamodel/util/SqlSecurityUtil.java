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
    
    /**
     * Validates and sanitizes database connection URLs to prevent Connection String Injection
     * Based on analysis of the codebase, allows these database types:
     * - Oracle: jdbc:oracle:thin:@host:port:sid or jdbc:oracle:thin:@//host:port/service
     * - SQL Server: jdbc:sqlserver://host:port;databaseName=dbname
     * - DDHybrid: jdbc:ddhybrid:host:port;database=dbname
     * 
     * @param dbConnUrl the database connection URL to validate
     * @param dbType the database type (oracle, sqlserver, etc.)
     * @return ValidationResult containing validation status and sanitized URL
     */
    public static SqlValidationResult validateConnectionUrl(String dbConnUrl, String dbType) {
        if (dbConnUrl == null || dbConnUrl.trim().isEmpty()) {
            logger.warn("Empty or null database connection URL provided");
            return new SqlValidationResult(false, "Connection URL cannot be empty", null);
        }
        
        // Check for dangerous characters and injection attempts FIRST (before trimming)
        if (containsDangerousUrlCharacters(dbConnUrl)) {
            logger.warn("Dangerous characters found in connection URL");
            return new SqlValidationResult(false, "URL contains potentially dangerous characters", null);
        }
        
        String trimmedUrl = dbConnUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();
        
        // Check for basic JDBC URL format
        if (!lowerCaseUrl.startsWith("jdbc:")) {
            logger.warn("Invalid JDBC URL format: {}", lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "URL must start with 'jdbc:'", null);
        }
        
        // Validate based on database type and URL pattern
        if (!isValidDatabaseUrlPattern(lowerCaseUrl, dbType)) {
            logger.warn("Invalid URL pattern for database type {}: {}", dbType, lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "Invalid URL pattern for specified database type", null);
        }
        
        // Sanitize URL by removing potentially dangerous parameters
        String sanitizedUrl = sanitizeConnectionUrlParameters(trimmedUrl);
        
        logger.debug("Connection URL validation successful");
        return new SqlValidationResult(true, "Connection URL is valid", sanitizedUrl);
    }
    
    /**
     * Validates that the URL pattern matches the expected format for the database type
     */
    private static boolean isValidDatabaseUrlPattern(String url, String dbType) {
        if (dbType == null) {
            return false;
        }
        
        String lowerDbType = dbType.toLowerCase();
        
        // First check if URL type matches database type
        boolean urlContainsOracle = url.contains("oracle");
        boolean urlContainsSqlServer = url.contains("sqlserver");
        boolean urlContainsDdhybrid = url.contains("ddhybrid");
        
        // Validate database type consistency
        switch (lowerDbType) {
            case "oracle":
                if (!urlContainsOracle) {
                    return false;
                }
                // Oracle URL patterns: jdbc:oracle:thin:@host:port:sid or jdbc:oracle:thin:@//host:port/service
                return url.matches("jdbc:oracle:thin:@[\\w\\.-]+:[0-9]+:[\\w\\.-]+") ||
                       url.matches("jdbc:oracle:thin:@//[\\w\\.-]+:[0-9]+/[\\w\\.-]+") ||
                       url.matches("jdbc:oracle:thin:@[\\w\\.-]+:[0-9]+/[\\w\\.-]+");
                       
            case "mssql":
            case "sqlserver":
                if (!urlContainsSqlServer) {
                    return false;
                }
                // SQL Server URL pattern: jdbc:sqlserver://host:port;databaseName=dbname
                return url.matches("jdbc:sqlserver://[\\w\\.-]+:[0-9]+;.*");
                
            case "ddhybrid":
                if (!urlContainsDdhybrid) {
                    return false;
                }
                // DDHybrid URL pattern: jdbc:ddhybrid:host:port;database=dbname
                return url.matches("jdbc:ddhybrid:[\\w\\.-]+:[0-9]+;.*");
                
            default:
                // For unknown database types, allow any valid JDBC URL
                return true;
        }
    }
    
    /**
     * Checks for dangerous characters that could be used for injection
     */
    private static boolean containsDangerousUrlCharacters(String url) {
        String lowerUrl = url.toLowerCase();
        
        // Check for script injection attempts
        if (url.matches(".*[<>\"'\\\\].*") ||
            lowerUrl.contains("javascript:") ||
            lowerUrl.contains("vbscript:") ||
            lowerUrl.contains("data:") ||
            lowerUrl.contains("file:")) {
            logger.debug("Found script injection pattern in URL");
            return true;
        }
        
        // Check for control characters (including null character)
        // Allow space (0x20) but block other control characters
        for (int i = 0; i < url.length(); i++) {
            char c = url.charAt(i);
            if (c < 0x20 || c == 0x7F) {
                logger.debug("Found control character at position {}: code {}", i, (int)c);
                return true;
            }
        }
        
        // Check for SQL injection patterns in URL - look for semicolon followed by SQL keywords
        if (lowerUrl.contains(";") && 
            (lowerUrl.contains("drop") || lowerUrl.contains("delete") || lowerUrl.contains("insert") ||
             lowerUrl.contains("update") || lowerUrl.contains("create") || lowerUrl.contains("alter") ||
             lowerUrl.contains("exec") || lowerUrl.contains("execute"))) {
            logger.debug("Found SQL injection pattern in URL");
            return true;
        }
        
        return false;
    }
    
    /**
     * Sanitizes connection URL by removing or encoding dangerous parameters
     */
    private static String sanitizeConnectionUrlParameters(String url) {
        // Remove any potential script injection parameters
        String sanitized = url.replaceAll("(?i)(javascript:|vbscript:|data:|file:)", "");
        
        // Remove control characters
        sanitized = sanitized.replaceAll("[\\x00-\\x1F\\x7F]", "");
        
        // Validate and sanitize specific parameters that are commonly abused
        sanitized = sanitized.replaceAll("(?i);\\s*(trustServerCertificate=false)", ";trustServerCertificate=false");
        
        // For SQL Server, ensure encrypt=false is properly set (as done in the original code)
        if (sanitized.toLowerCase().contains("sqlserver") && !sanitized.toLowerCase().contains("encrypt=")) {
            if (!sanitized.endsWith(";")) {
                sanitized += ";";
            }
            sanitized += "encrypt=false";
        }
        
        return sanitized;
    }
    
    /**
     * Validates and sanitizes HTTP/HTTPS service URLs (for REST APIs, web services, etc.)
     * Different from database connection URLs - these are for web service endpoints
     * 
     * @param serviceUrl the HTTP/HTTPS service URL to validate
     * @param serviceType the type of service (deltek, d365, etc.)
     * @return ValidationResult containing validation status and sanitized URL
     */
    public static SqlValidationResult validateServiceUrl(String serviceUrl, String serviceType) {
        if (serviceUrl == null || serviceUrl.trim().isEmpty()) {
            logger.warn("Empty or null service URL provided");
            return new SqlValidationResult(false, "Service URL cannot be empty", null);
        }
        
        // Check for dangerous characters first
        if (containsDangerousUrlCharacters(serviceUrl)) {
            logger.warn("Dangerous characters found in service URL");
            return new SqlValidationResult(false, "URL contains potentially dangerous characters", null);
        }
        
        String trimmedUrl = serviceUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();
        
        // Check for valid HTTP/HTTPS format
        if (!lowerCaseUrl.startsWith("http://") && !lowerCaseUrl.startsWith("https://")) {
            logger.warn("Invalid service URL format: {}", lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "Service URL must start with 'http://' or 'https://'", null);
        }
        
        // Validate URL pattern for known service types
        if (!isValidServiceUrlPattern(lowerCaseUrl, serviceType)) {
            logger.warn("Invalid service URL pattern for type {}: {}", serviceType, lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "Invalid URL pattern for specified service type", null);
        }
        
        // Sanitize URL
        String sanitizedUrl = sanitizeServiceUrl(trimmedUrl);
        
        logger.debug("Service URL validation successful");
        return new SqlValidationResult(true, "Service URL is valid", sanitizedUrl);
    }
    
    /**
     * Validates service URL patterns for different service types
     */
    private static boolean isValidServiceUrlPattern(String url, String serviceType) {
        if (serviceType == null) {
            return true; // Allow unknown service types
        }
        
        String lowerServiceType = serviceType.toLowerCase();
        
        switch (lowerServiceType) {
            case "deltek":
                // Deltek cloud URLs typically contain deltek domains
                return url.contains("deltek.com") || url.contains("axcloud.dynamics.com") || 
                       url.matches("https?://[\\w\\.-]+:[0-9]+/?.*");
            case "d365":
                // D365 URLs typically contain microsoft/dynamics domains
                return url.contains("dynamics.com") || url.contains("microsoft.com") ||
                       url.matches("https?://[\\w\\.-]+:[0-9]+/?.*");
            default:
                // For unknown types, allow any valid HTTP/HTTPS URL
                return url.matches("https?://[\\w\\.-]+(:[0-9]+)?/?.*");
        }
    }
    
    /**
     * Sanitizes service URLs by removing dangerous content
     */
    private static String sanitizeServiceUrl(String url) {
        // Remove any potential script injection
        String sanitized = url.replaceAll("(?i)(javascript:|vbscript:|data:)", "");
        
        // Remove control characters
        sanitized = sanitized.replaceAll("[\\u0000-\\u001F\\u007F]", "");
        
        // Ensure HTTPS for sensitive services (optional - you can enable this)
        // if (sanitized.startsWith("http://") && shouldForceHttps(sanitized)) {
        //     sanitized = sanitized.replace("http://", "https://");
        // }
        
        return sanitized;
    }
}