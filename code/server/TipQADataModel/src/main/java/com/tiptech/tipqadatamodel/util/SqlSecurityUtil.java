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
            logger.warn("SQL_SECURITY_EMPTY_OR_NULL_SQL_QUERY_PROVIDED");
            return new SqlValidationResult(false, "SQL_SECURITY_EMPTY_OR_NULL_SQL_QUERY_PROVIDED", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Only allow SELECT statements and CTEs (which start with WITH)
        if (!lowerCaseQuery.startsWith("select") && !lowerCaseQuery.startsWith("with")) {
            logger.warn("SQL_SECURITY_NON_SELECT_CTE_QUERY_ATTEMPTED: {}", lowerCaseQuery.substring(0, Math.min(50, lowerCaseQuery.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_NON_SELECT_CTE_QUERY_ATTEMPTED", null);
        }
        
        // Check for forbidden keywords with context awareness
        if (containsForbiddenKeywords(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_QUERY", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*")) {
            logger.warn("SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_QUERY", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_QUERY", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_QUERY", null);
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
            logger.warn("SQL_SECURITY_EMPTY_OR_NULL_SQL_INSERT_QUERY_PROVIDED");
            return new SqlValidationResult(false, "SQL_SECURITY_EMPTY_OR_NULL_SQL_INSERT_QUERY_PROVIDED", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Allow INSERT statements and Oracle BEGIN/END blocks
        boolean isValidInsertStart = lowerCaseQuery.startsWith("insert") || 
                                   (lowerCaseQuery.startsWith("begin") && 
                                    lowerCaseQuery.contains("insert into"));
        
        if (!isValidInsertStart) {
            logger.warn("SQL_SECURITY_NON_INSERT_QUERY_ATTEMPTED: {}", lowerCaseQuery.substring(0, Math.min(50, lowerCaseQuery.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_NON_INSERT_QUERY_ATTEMPTED", null);
        }
        
        // For Oracle BEGIN/END blocks, validate they contain only INSERT and RETURNING clauses
        if (lowerCaseQuery.startsWith("begin")) {
            if (!isValidOracleInsertBlock(lowerCaseQuery)) {
                logger.warn("SQL_SECURITY_INVALID_ORACLE_BEGIN_END_BLOCK_STRUCTURE");
                return new SqlValidationResult(false, "SQL_SECURITY_INVALID_ORACLE_BEGIN_END_BLOCK_STRUCTURE", null);
            }
        }
        
        // Check for forbidden keywords with context awareness for INSERT queries
        if (containsForbiddenInsertKeywords(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_INSERT_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_INSERT_QUERY", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace, except for Oracle END;)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*") && !lowerCaseQuery.matches(".*insert.*returning.*into.*end;?\\s*$")) {
            logger.warn("SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_INSERT_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_INSERT_QUERY", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_INSERT_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_INSERT_QUERY", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            logger.warn("SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_INSERT_QUERY");
            return new SqlValidationResult(false, "SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_INSERT_QUERY", null);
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
            case "sp_":
                return query.matches("^sp_.*");
            case "script":
                // Look for script as a standalone word or in dangerous contexts like <script>
                return query.matches(".*\\bscript\\b.*") || query.contains("<script>");
            case "javascript":
                // Look for javascript: protocol or as standalone word
                return query.contains("javascript:") || query.matches(".*\\bjavascript\\b.*");
            case "vbscript":
                // Look for vbscript: protocol or as standalone word
                return query.contains("vbscript:") || query.matches(".*\\bvbscript\\b.*");
            case "onload":
            case "onerror":
                // These are typically HTML event handlers, look for them as attributes
                return query.matches(".*\\b" + keyword + "\\s*=.*");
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
            case "script":
                // Look for script as a standalone word or in dangerous contexts like <script>
                return query.matches(".*\\bscript\\b.*") || query.contains("<script>");
            case "javascript":
                // Look for javascript: protocol or as standalone word
                return query.contains("javascript:") || query.matches(".*\\bjavascript\\b.*");
            case "vbscript":
                // Look for vbscript: protocol or as standalone word
                return query.contains("vbscript:") || query.matches(".*\\bvbscript\\b.*");
            case "onload":
            case "onerror":
                // These are typically HTML event handlers, look for them as attributes
                return query.matches(".*\\b" + keyword + "\\s*=.*");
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
            logger.warn("SQL_SECURITY_EMPTY_OR_NULL_DATABASE_CONNECTION_URL_PROVIDED");
            return new SqlValidationResult(false, "SQL_SECURITY_EMPTY_OR_NULL_DATABASE_CONNECTION_URL_PROVIDED", null);
        }
        
        // Check for dangerous characters and injection attempts FIRST (before trimming)
        if (containsDangerousUrlCharacters(dbConnUrl)) {
            logger.warn("SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_CONNECTION_URL");
            return new SqlValidationResult(false, "SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_CONNECTION_URL", null);
        }
        
        String trimmedUrl = dbConnUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();
        
        // Check for basic JDBC URL format
        if (!lowerCaseUrl.startsWith("jdbc:")) {
            logger.warn("SQL_SECURITY_INVALID_JDBC_URL_FORMAT: {}", lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_INVALID_JDBC_URL_FORMAT", null);
        }
        
        // Validate based on database type and URL pattern
        if (!isValidDatabaseUrlPattern(lowerCaseUrl, dbType)) {
            logger.warn("SQL_SECURITY_INVALID_URL_PATTERN_FOR_DATABASE_TYPE {}: {}", dbType, lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_INVALID_URL_PATTERN_FOR_DATABASE_TYPE", null);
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
            logger.warn("SQL_SECURITY_EMPTY_OR_NULL_SERVICE_URL_PROVIDED");
            return new SqlValidationResult(false, "SQL_SECURITY_EMPTY_OR_NULL_SERVICE_URL_PROVIDED", null);
        }
        
        // Check for dangerous characters first
        if (containsDangerousUrlCharacters(serviceUrl)) {
            logger.warn("SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_SERVICE_URL");
            return new SqlValidationResult(false, "SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_SERVICE_URL", null);
        }
        
        String trimmedUrl = serviceUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();
        
        // Check for valid HTTP/HTTPS format
        if (!lowerCaseUrl.startsWith("http://") && !lowerCaseUrl.startsWith("https://")) {
            logger.warn("SQL_SECURITY_INVALID_SERVICE_URL_FORMAT: {}", lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_INVALID_SERVICE_URL_FORMAT", null);
        }
        
        // Validate URL pattern for known service types
        if (!isValidServiceUrlPattern(lowerCaseUrl, serviceType)) {
            logger.warn("SQL_SECURITY_INVALID_SERVICE_URL_PATTERN_FOR_TYPE {}: {}", serviceType, lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length())));
            return new SqlValidationResult(false, "SQL_SECURITY_INVALID_SERVICE_URL_PATTERN_FOR_TYPE", null);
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
