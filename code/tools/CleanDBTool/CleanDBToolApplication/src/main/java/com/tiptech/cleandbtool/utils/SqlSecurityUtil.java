// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
/*
 * SQL Security Utility for preventing SQL injection attacks
 * Provides validation and sanitization for user-provided SQL queries
 * Shared utility for use across all TipQA modules
 */
package com.tiptech.cleandbtool.utils;

import com.tiptech.cleandbtool.dto.SqlValidationResult;
import com.tiptech.cleandbtool.dto.ValidationResult;

/**
 * Utility class for SQL security validation and sanitization
 * Helps prevent SQL injection attacks by validating user input
 */
public class SqlSecurityUtil {
    
    // Forbidden keywords that could be used for SQL injection or unauthorized operations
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
            return new SqlValidationResult(false, "Query cannot be empty", null);
        }
        
        String trimmedQuery = querySQL.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Only allow SELECT statements and CTEs (which start with WITH)
        if (!lowerCaseQuery.startsWith("select") && !lowerCaseQuery.startsWith("with")) {
            return new SqlValidationResult(false, "Only SELECT queries and CTEs are allowed", null);
        }
        
        // Check for forbidden keywords with context awareness
        if (containsForbiddenKeywords(lowerCaseQuery)) {
            return new SqlValidationResult(false, "Query contains forbidden operations", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*")) {
            return new SqlValidationResult(false, "Multiple statements are not allowed", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "Query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "Query contains dangerous string patterns", null);
        }
        
        return new SqlValidationResult(true, "Query is valid", trimmedQuery);
    }
    
    /**
     * Validates UPDATE SQL queries for potential SQL injection attacks and ensures safe operations
     * Only allows legitimate UPDATE statements with proper WHERE clauses
     * 
     * @param updateQuery The UPDATE query to validate
     * @return SqlValidationResult containing validation outcome and sanitized query
     */
    public static SqlValidationResult validateUpdateQuery(String updateQuery) {
        if (updateQuery == null || updateQuery.trim().isEmpty()) {
            return new SqlValidationResult(false, "UPDATE query cannot be null or empty", null);
        }
        
        String trimmedQuery = updateQuery.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Must be an UPDATE query
        if (!lowerCaseQuery.startsWith("update")) {
            return new SqlValidationResult(false, "Query must be an UPDATE statement", null);
        }
        
        // Check for forbidden keywords that could be used maliciously
        if (containsForbiddenUpdateKeywords(lowerCaseQuery)) {
            return new SqlValidationResult(false, "UPDATE query contains forbidden operations", null);
        }
        
        // Ensure UPDATE has proper structure: UPDATE table SET column = value WHERE condition
        if (!hasValidUpdateStructure(lowerCaseQuery)) {
            return new SqlValidationResult(false, "UPDATE query has invalid structure", null);
        }
        
        // Block multiple statements and injection attempts with semicolons
        if (containsMultipleStatements(lowerCaseQuery)) {
            return new SqlValidationResult(false, "Multiple statements are not allowed in UPDATE queries", null);
        }
        
        // Block common SQL injection patterns
        if (containsUpdateInjectionPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "UPDATE query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousUpdateStringPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "UPDATE query contains dangerous string patterns", null);
        }


        return new SqlValidationResult(true, "UPDATE query is valid", trimmedQuery);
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
     * Validates table name for safe usage in dynamic SQL
     * 
     * @param tableName the table name to validate
     * @return true if the table name is safe to use
     */
    public static boolean isValidTableName(String tableName) {
        if (tableName == null || tableName.trim().isEmpty()) {
            return false;
        }
        
        String trimmed = tableName.trim();
        
        // Check length (reasonable limit for table names)
        if (trimmed.length() > 128) {
            return false;
        }
        
        // Table name should contain only alphanumeric characters, underscores, and periods (for schema.table)
        // Should not start with a number
        if (!trimmed.matches("^[a-zA-Z_][a-zA-Z0-9_]*(?:\\.[a-zA-Z_][a-zA-Z0-9_]*)?$")) {
            return false;
        }
        
        // Check for SQL injection attempts in table names
        String lowerTableName = trimmed.toLowerCase();
        String[] dangerousPatterns = {"'", "\"", ";", "--", "/*", "*/", "drop", "create", "alter"};
        for (String pattern : dangerousPatterns) {
            if (lowerTableName.contains(pattern)) {
                return false;
            }
        }
        
        return true;
    }
    
    /**
     * Validates column name for safe usage in dynamic SQL
     * 
     * @param columnName the column name to validate
     * @return true if the column name is safe to use
     */
    public static boolean isValidColumnName(String columnName) {
        if (columnName == null || columnName.trim().isEmpty()) {
            return false;
        }
        
        String trimmed = columnName.trim();
        
        // Check length (reasonable limit for column names)
        if (trimmed.length() > 128) {
            return false;
        }
        
        // Column name should contain only alphanumeric characters and underscores
        // Should not start with a number
        if (!trimmed.matches("^[a-zA-Z_][a-zA-Z0-9_]*$")) {
            return false;
        }
        
        // Check for SQL injection attempts in column names
        String lowerColumnName = trimmed.toLowerCase();
        String[] dangerousPatterns = {"'", "\"", ";", "--", "/*", "*/", "drop", "create", "alter"};
        for (String pattern : dangerousPatterns) {
            if (lowerColumnName.contains(pattern)) {
                return false;
            }
        }
        
        return true;
    }
    
    /**
     * Validates a string value for safe usage in SQL queries
     * This method should be used before parameterizing values
     * 
     * @param value the string value to validate
     * @param maxLength the maximum allowed length
     * @return true if the value is safe to use
     */
    public static boolean isValidStringValue(String value, int maxLength) {
        if (value == null) {
            return true; // Null values are handled by SQL parameters
        }
        
        // Check length
        if (value.length() > maxLength) {
            return false;
        }
        
        // Check for potential injection patterns (even though we use parameterized queries)
        String lowerValue = value.toLowerCase();
        
        // Flag extremely suspicious patterns that might indicate injection attempts
        if (lowerValue.contains("';") || 
            lowerValue.contains("--") ||
            lowerValue.contains("/*") ||
            lowerValue.contains("*/") ||
            lowerValue.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*") ||
            lowerValue.matches(".*\\bunion\\s+select\\b.*")) {
            return false;
        }
        
        return true;
    }
    
    /**
     * Escapes special characters in a string for safe inclusion in SQL
     * Note: This should NOT be used as a replacement for parameterized queries
     * 
     * @param input the string to escape
     * @return the escaped string
     */
    public static String escapeString(String input) {
        if (input == null) {
            return null;
        }
        
        // Escape single quotes by doubling them
        return input.replace("'", "''");
    }

    /**
     * Validates and sanitizes database connection URLs to prevent Connection String Injection
     * Based on analysis of the codebase, allows these database types:
     * - Oracle: jdbc:oracle:thin:@host:port:sid or jdbc:oracle:thin:@//host:port/service
     * - SQL Server: jdbc:sqlserver://host:port;databaseName=dbname
     *
     * @param dbConnUrl the database connection URL to validate
     * @param dbType the database type (oracle, mssql, etc.)
     * @return ValidationResult containing validation status and sanitized URL
     */
    public static ValidationResult validateConnectionUrl(String dbConnUrl, String dbType) {
        if (dbConnUrl == null || dbConnUrl.trim().isEmpty()) {
            return new ValidationResult(false, "Connection URL cannot be empty", null);
        }

        // Check for dangerous characters and injection attempts FIRST (before trimming)
        if (containsDangerousUrlCharacters(dbConnUrl)) {
            return new ValidationResult(false, "URL contains potentially dangerous characters", null);
        }

        String trimmedUrl = dbConnUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();

        // Validate based on database type and URL pattern
        if (!isValidDatabaseUrlPattern(lowerCaseUrl, dbType)) {
            return new ValidationResult(false, "Invalid URL pattern for specified database type", null);
        }

        // Sanitize URL by removing potentially dangerous parameters
        String sanitizedUrl = sanitizeConnectionUrlParameters(trimmedUrl);

        return new ValidationResult(true, "Connection URL is valid", sanitizedUrl);
    }

    /**
     * Validates that the URL pattern matches the expected format for the database type
     * Supports both full JDBC URLs and simplified connection strings
     */
    private static boolean isValidDatabaseUrlPattern(String url, String dbType) {
        if (dbType == null) {
            return false;
        }

        String lowerDbType = dbType.toLowerCase();

        // Check if it's a full JDBC URL or simplified connection string
        boolean isFullJdbcUrl = url.startsWith("jdbc:");

        switch (lowerDbType) {
            case "oracle":
                if (isFullJdbcUrl) {
                    // Full JDBC Oracle URL patterns
                    if (!url.contains("oracle")) {
                        return false;
                    }
                    return url.matches("jdbc:oracle:thin:@[\\w\\.-]+:[0-9]+:[\\w\\.-]+") ||
                            url.matches("jdbc:oracle:thin:@//[\\w\\.-]+:[0-9]+/[\\w\\.-]+") ||
                            url.matches("jdbc:oracle:thin:@[\\w\\.-]+:[0-9]+/[\\w\\.-]+");
                } else {
                    // Simplified Oracle connection string patterns:
                    // Examples: ASHV2022:1521/O19, localhost:1521:XE, db.domain.com:1521/PROD
                    return url.matches("[\\w\\.-]+:[0-9]+:[\\w\\.-]+") ||    // host:port:sid
                            url.matches("[\\w\\.-]+:[0-9]+/[\\w\\.-]+") ||    // host:port/service
                            url.matches("[\\w\\.-]+");                      // Just hostname (for tnsnames)
                }

            case "mssql":
            case "sqlserver":
                if (isFullJdbcUrl) {
                    // Full JDBC SQL Server URL pattern
                    if (!url.contains("sqlserver")) {
                        return false;
                    }
                    return url.matches("jdbc:sqlserver://[\\w\\.-]+:[0-9]+;.*");
                } else {
                    // Simplified SQL Server connection string patterns:
                    // Examples: ASHV1911.ads.deltek.com;encrypt=false, server:1433;options
                    return url.matches("[\\w\\.-]+(:[0-9]+)?(;.*)?$");     // host[:port][;options]
                }

            default:
                // For unknown database types, be more permissive
                if (isFullJdbcUrl) {
                    // JDBC URLs: jdbc:protocol://host:port/path
                    return url.matches("jdbc:[\\w]+://[\\w\\.-]+(:[0-9]+)?.*");
                } else {
                    // Allow various connection string formats for unknown types:
                    // - Simple hostname: hostname
                    // - With port: hostname:port
                    // - With path: hostname:port/path or hostname/path
                    // - With protocol: protocol://hostname:port
                    // - With parameters: hostname;param=value
                    return url.matches("[\\w\\.-]+") ||                                    // hostname
                            url.matches("[\\w\\.-]+:[0-9]+") ||                           // hostname:port
                            url.matches("[\\w\\.-]+(:[0-9]+)?/[\\w\\.-]+") ||             // hostname[:port]/path
                            url.matches("[\\w\\.-]+(:[0-9]+)?(;.*)?$") ||                // hostname[:port][;params]
                            url.matches("[\\w]+://[\\w\\.-]+(:[0-9]+)?.*");              // protocol://hostname[:port][/path]
                }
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
            return true;
        }

        // Check for control characters (including null character)
        // Allow space (0x20) but block other control characters
        for (int i = 0; i < url.length(); i++) {
            char c = url.charAt(i);
            if (c < 0x20 || c == 0x7F) {
                return true;
            }
        }

        // Check for SQL injection patterns in URL - look for semicolon followed by SQL keywords
        // But allow legitimate connection parameters like encrypt=false, trustServerCertificate=true
        if (lowerUrl.contains(";")) {
            // Split on semicolon and check each parameter
            String[] parts = lowerUrl.split(";");
            for (int i = 1; i < parts.length; i++) { // Start from 1 to skip the main URL part
                String param = parts[i].trim();
                // Allow legitimate connection parameters
                if (!param.matches("^(encrypt|trustservercertificate|databasename|instancename|" +
                        "applicationname|workstationid|selectmethod|sendstringparametersasunicode|" +
                        "lastUpdateCount|prepareSQL|packetSize|loginTimeout|socketTimeout|" +
                        "lockTimeout|readOnlyIntent|multiSubnetFailover|failoverPartner|" +
                        "maxReconnects|reconnectInterval|hostNameInCertificate|" +
                        "authenticationScheme|authentication|integratedSecurity|" +
                        "serverNameAsACE|transparentNetworkIPResolution)\\s*=.*$")) {
                    // Check if this parameter contains SQL keywords
                    if (param.matches(".*(drop|delete|insert|update|create|alter|exec|execute).*")) {
                        return true;
                    }
                }
            }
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

        // For SQL Server URLs (both JDBC and simplified), ensure proper parameter handling
        String lowerSanitized = sanitized.toLowerCase();
        if (lowerSanitized.contains("sqlserver") ||
                (lowerSanitized.contains(";") && lowerSanitized.matches(".*[\\w\\.-]+(:[0-9]+)?;.*"))) {
            // Only add encrypt=false if it's not already present
            if (!lowerSanitized.contains("encrypt=")) {
                if (!sanitized.endsWith(";")) {
                    sanitized += ";";
                }
                sanitized += "encrypt=false";
            }
        }

        return sanitized;
    }
    
    /**
     * Validates trigger enable/disable operations to prevent SQL injection
     * Only allows ALTER TRIGGER and ENABLE/DISABLE TRIGGER statements with safe identifiers
     * 
     * @param triggerSQL the trigger operation SQL to validate
     * @param triggerName the trigger name being operated on
     * @param tableName the table name (can be null for Oracle ALTER TRIGGER)
     * @param isEnable true for ENABLE operation, false for DISABLE
     * @param databaseType the database type (oracle, sqlserver, etc.)
     * @return SqlValidationResult containing validation status and sanitized SQL
     */
    public static SqlValidationResult validateTriggerOperation(String triggerSQL, String triggerName, 
                                                              String tableName, boolean isEnable, String databaseType) {
        if (triggerSQL == null || triggerSQL.trim().isEmpty()) {
            return new SqlValidationResult(false, "Trigger SQL cannot be empty", null);
        }
        
        if (triggerName == null || triggerName.trim().isEmpty()) {
            return new SqlValidationResult(false, "Trigger name cannot be empty", null);
        }
        
        if (databaseType == null || databaseType.trim().isEmpty()) {
            return new SqlValidationResult(false, "Database type cannot be empty", null);
        }
        
        String trimmedSQL = triggerSQL.trim();
        String lowerCaseSQL = trimmedSQL.toLowerCase();
        String lowerDbType = databaseType.toLowerCase();
        
        // Validate trigger name format
        if (!isValidTriggerName(triggerName, lowerDbType)) {
            return new SqlValidationResult(false, "Invalid trigger name format", null);
        }
        
        // Validate table name if provided
        if (tableName != null && !tableName.trim().isEmpty() && !isValidTableName(tableName, lowerDbType)) {
            return new SqlValidationResult(false, "Invalid table name format", null);
        }
        
        // Check for dangerous patterns in the SQL
        if (containsDangerousTriggerPatterns(lowerCaseSQL)) {
            return new SqlValidationResult(false, "SQL contains potentially dangerous patterns", null);
        }
        
        // Validate based on database type and expected pattern
        boolean isValidPattern = false;
        String expectedPattern = "";
        
        if ("oracle".equals(lowerDbType)) {
            // Oracle: ALTER TRIGGER trigger_name ENABLE/DISABLE
            String expectedAction = isEnable ? "enable" : "disable";
            expectedPattern = "alter trigger " + triggerName.toLowerCase() + " " + expectedAction;
            isValidPattern = lowerCaseSQL.equals(expectedPattern);
        } else if ("sqlserver".equals(lowerDbType) || "mssql".equals(lowerDbType)) {
            // SQL Server: ENABLE/DISABLE TRIGGER trigger_name ON table_name
            if (tableName == null || tableName.trim().isEmpty()) {
                return new SqlValidationResult(false, "Table name is required for SQL Server trigger operations", null);
            }
            String expectedAction = isEnable ? "enable" : "disable";
            expectedPattern = expectedAction + " trigger " + triggerName.toLowerCase() + " on " + tableName.toLowerCase();
            isValidPattern = lowerCaseSQL.equals(expectedPattern);
        } else {
            return new SqlValidationResult(false, "Unsupported database type for trigger operations: " + databaseType, null);
        }
        
        if (!isValidPattern) {
            return new SqlValidationResult(false, 
                "SQL does not match expected pattern. Expected: " + expectedPattern + ", Got: " + lowerCaseSQL, null);
        }
        
        return new SqlValidationResult(true, "Trigger operation is valid", trimmedSQL);
    }
    
    /**
     * Validates that a trigger name is safe for use in SQL statements
     * 
     * @param triggerName the trigger name to validate
     * @param databaseType the database type (oracle, sqlserver, etc.)
     * @return true if the trigger name is safe
     */
    private static boolean isValidTriggerName(String triggerName, String databaseType) {
        if (triggerName == null || triggerName.trim().isEmpty()) {
            return false;
        }
        
        String trimmed = triggerName.trim();
        
        // Check length based on database type
        int maxLength = getMaxIdentifierLength(databaseType);
        if (trimmed.length() > maxLength) {
            return false;
        }
        
        // Trigger name should contain only alphanumeric characters, underscores, and periods (for schema.trigger)
        // Should not start with a number
        if (!trimmed.matches("^[a-zA-Z_][a-zA-Z0-9_]*(?:\\.[a-zA-Z_][a-zA-Z0-9_]*)?$")) {
            return false;
        }
        
        // Check for SQL injection attempts in trigger names
        String lowerTriggerName = trimmed.toLowerCase();
        String[] dangerousPatterns = {"'", "\"", ";", "--", "/*", "*/", "drop", "create", "alter", "exec", "execute"};
        for (String pattern : dangerousPatterns) {
            if (lowerTriggerName.contains(pattern)) {
                return false;
            }
        }
        
        return true;
    }
    
    /**
     * Validates that a table name is safe for use in SQL statements
     * 
     * @param tableName the table name to validate
     * @param databaseType the database type (oracle, sqlserver, etc.)
     * @return true if the table name is safe
     */
    private static boolean isValidTableName(String tableName, String databaseType) {
        if (tableName == null || tableName.trim().isEmpty()) {
            return false;
        }
        
        String trimmed = tableName.trim();
        
        // Check length based on database type
        int maxLength = getMaxIdentifierLength(databaseType);
        if (trimmed.length() > maxLength) {
            return false;
        }
        
        // Table name should contain only alphanumeric characters, underscores, and periods (for schema.table)
        // Should not start with a number
        if (!trimmed.matches("^[a-zA-Z_][a-zA-Z0-9_]*(?:\\.[a-zA-Z_][a-zA-Z0-9_]*)?$")) {
            return false;
        }
        
        // Check for SQL injection attempts in table names
        String lowerTableName = trimmed.toLowerCase();
        String[] dangerousPatterns = {"'", "\"", ";", "--", "/*", "*/", "drop", "create", "alter"};
        for (String pattern : dangerousPatterns) {
            if (lowerTableName.contains(pattern)) {
                return false;
            }
        }
        
        return true;
    }
    
    /**
     * Checks for dangerous patterns specific to trigger operations
     */
    private static boolean containsDangerousTriggerPatterns(String sql) {
        // Check for multiple statements
        if (sql.contains(";") && sql.indexOf(';') < sql.length() - 1) {
            return true;
        }
        
        // Check for comments or script injection
        if (sql.contains("--") || sql.contains("/*") || sql.contains("*/")) {
            return true;
        }
        
        // Check for other DDL operations that shouldn't be in trigger enable/disable
        String[] forbiddenOperations = {
            "create", "drop", "insert", "update", "delete", "truncate",
            "exec", "execute", "sp_", "xp_", "grant", "revoke", "deny"
        };
        
        for (String operation : forbiddenOperations) {
            if (sql.contains(operation)) {
                return true;
            }
        }
        
        // Check for SQL injection patterns
        if (sql.matches(".*['\"].*['\"].*") || 
            sql.contains("union") ||
            sql.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*") ||
            sql.matches(".*\\band\\s+1\\s*=\\s*1\\b.*")) {
            return true;
        }
        
        return false;
    }
    
    /**
     * Returns the maximum identifier length for the specified database type
     * 
     * @param databaseType the database type (oracle, sqlserver, etc.)
     * @return the maximum identifier length in characters
     */
    private static int getMaxIdentifierLength(String databaseType) {
        if (databaseType == null) {
            return 30; // Conservative default
        }
        
        String lowerDbType = databaseType.toLowerCase();
        switch (lowerDbType) {
            case "oracle":
                // Oracle 12.2+ supports 128 characters, but older versions only support 30
                // For maximum compatibility, we use 30 characters
                return 30;
            case "sqlserver":
            case "mssql":
                // SQL Server supports 128 characters for identifiers
                return 128;
            default:
                // Conservative default for unknown database types
                return 30;
        }
    }
    
    /**
     * Checks for forbidden keywords specifically for UPDATE queries
     */
    private static boolean containsForbiddenUpdateKeywords(String query) {
        // Keywords that should not appear in UPDATE statements
        String[] forbiddenKeywords = {
            "drop", "create", "alter", "truncate", "delete", "insert",
            "exec", "execute", "sp_", "xp_", "backup", "restore", 
            "shutdown", "reconfigure", "grant", "revoke", "deny",
            "bulk", "openrowset", "opendatasource", "openquery", "openxml"
        };
        
        for (String keyword : forbiddenKeywords) {
            if (isKeywordInDangerousUpdateContext(query, keyword)) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Checks if a keyword appears in a potentially dangerous context for UPDATE queries
     */
    private static boolean isKeywordInDangerousUpdateContext(String query, String keyword) {
        switch (keyword.toLowerCase()) {
            case "drop":
                return query.matches(".*\\bdrop\\s+(table|database|index|view)\\b.*");
            case "create":
                return query.matches(".*\\bcreate\\s+(table|database|index|view|procedure|function)\\b.*");
            case "alter":
                return query.matches(".*\\balter\\s+(table|database)\\b.*");
            case "truncate":
                return query.matches(".*\\btruncate\\s+table\\b.*");
            case "delete":
                return query.matches(".*\\bdelete\\s+from\\b.*");
            case "insert":
                return query.matches(".*\\binsert\\s+into\\b.*");
            case "exec":
            case "execute":
                return query.matches(".*\\b(exec|execute)\\s+\\w+.*");
            case "sp_":
                return query.matches(".*\\bsp_\\w+.*");
            case "xp_":
                return query.matches(".*\\bxp_\\w+.*");
            default:
                // For other keywords, use simple contains check
                return query.contains(keyword);
        }
    }
    
    /**
     * Validates that UPDATE query has proper structure
     */
    private static boolean hasValidUpdateStructure(String query) {
        // Basic UPDATE structure: UPDATE table_name SET column = value WHERE condition
        // Simplified validation - just check for required keywords in proper order
        String normalized = query.replaceAll("\\s+", " ").trim().toLowerCase();
        
        // Check that it starts with UPDATE
        if (!normalized.startsWith("update ")) {
            return false;
        }
        
        // Check that SET appears after UPDATE
        int setIndex = normalized.indexOf(" set ");
        if (setIndex == -1) {
            return false;
        }
        
        // Check that WHERE appears after SET
        int whereIndex = normalized.indexOf(" where ");
        if (whereIndex == -1 || whereIndex <= setIndex) {
            return false;
        }
        
        // Ensure there's content between UPDATE and SET (table name)
        String tablePart = normalized.substring(7, setIndex).trim(); // 7 = "update ".length()
        if (tablePart.isEmpty()) {
            return false;
        }
        
        // Ensure there's content between SET and WHERE (column assignments)
        String setPart = normalized.substring(setIndex + 5, whereIndex).trim(); // 5 = " set ".length()
        if (setPart.isEmpty()) {
            return false;
        }
        
        // Ensure there's content after WHERE (conditions)
        String wherePart = normalized.substring(whereIndex + 7).trim(); // 7 = " where ".length()
        if (wherePart.isEmpty()) {
            return false;
        }
        
        return true;
    }
    
    /**
     * Checks for common SQL injection patterns specific to UPDATE queries
     */
    private static boolean containsUpdateInjectionPatterns(String query) {
        return query.matches(".*['\"]\\s*;.*") || 
               query.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\band\\s+1\\s*=\\s*1\\b.*") ||
               query.matches(".*\\bor\\s+['\"].*['\"]\\s*=\\s*['\"].*['\"].*") ||
               query.contains("'='") ||
               query.contains("\"=\"") ||
               query.matches(".*'\\s*\\+\\s*'.*") ||
               query.matches(".*\"\\s*\\+\\s*\".*") ||
               // Check for comment-based injection (flexible patterns)
               query.matches(".*--.*") ||
               query.matches(".*/\\*.*\\*/.*") ||
               // Check for UNION injection in UPDATE (less common but possible)
               query.matches(".*\\bunion\\s+select\\b.*") ||
               // Check for subqueries in WHERE clause (blind injection attempts)
               query.matches("(?i).*\\bwhere\\b.*\\(\\s*select\\b.*") ||
               // Check for nested SELECT statements anywhere (data extraction attempts)
               query.matches("(?i).*\\bselect\\b.*\\bfrom\\b.*") ||
               // Check for information_schema or system table access
               query.matches(".*\\binformation_schema\\b.*") ||
               query.matches(".*\\bsys\\..*") ||
               query.matches(".*\\bsysobjects\\b.*") ||
               query.matches(".*\\bsyscolumns\\b.*") ||
               // Check for password/user enumeration patterns (case insensitive)
               query.matches("(?i).*\\bpassword\\b.*") ||
               query.matches("(?i).*\\busername\\b.*") ||
               query.matches("(?i).*\\buser\\b.*") ||
               // Check for string functions used in blind injection (case insensitive)
               query.matches("(?i).*\\bsubstr\\s*\\(.*") ||
               query.matches("(?i).*\\bsubstring\\s*\\(.*") ||
               query.matches("(?i).*\\bleft\\s*\\(.*") ||
               query.matches("(?i).*\\bright\\s*\\(.*") ||
               query.matches("(?i).*\\bmid\\s*\\(.*");
    }
    
    /**
     * Checks for dangerous string manipulation patterns in UPDATE queries
     */
    private static boolean containsDangerousUpdateStringPatterns(String query) {
        // Check for dangerous CHAR() function calls
        return query.matches(".*\\bchar\\s*\\(\\s*[0-9]+\\s*\\).*") ||
               query.contains("ascii(") ||
               // Check for long hex strings that might be used for obfuscation
               query.matches(".*0x[0-9a-f]{8,}.*") ||
               // Check for suspicious CAST/CONVERT patterns with hex
               query.matches(".*cast\\s*\\(\\s*0x[0-9a-f]+.*") ||
               query.matches(".*convert\\s*\\(\\s*.*char.*0x[0-9a-f]+.*") ||
               // Check for concatenation that might be used to bypass filters
               query.matches(".*\\|\\|.*") ||  // Oracle concatenation
               query.matches(".*\\bconcat\\s*\\(.*") ||  // SQL function concatenation
               // Check for substring operations that might be used maliciously
               query.matches(".*\\bsubstring\\s*\\(.*") ||
               query.matches(".*\\bsubstr\\s*\\(.*");
    }
    
    /**
     * Checks for multiple statements which could indicate SQL injection
     */
    private static boolean containsMultipleStatements(String query) {
        // Check for semicolon followed by any SQL keyword or command
        // This catches cases like "UPDATE table; DROP TABLE" even with comments
        if (query.contains(";")) {
            // Split on semicolon and check what comes after
            String[] parts = query.split(";");
            for (int i = 1; i < parts.length; i++) {
                String part = parts[i].trim();
                // Remove comment prefixes to see what's underneath
                part = part.replaceAll("^\\s*--.*", "").trim();
                part = part.replaceAll("/\\*.*?\\*/", "").trim();
                
                if (!part.isEmpty()) {
                    // Check if it looks like a SQL statement
                    String[] sqlKeywords = {
                        "select", "insert", "update", "delete", "drop", "create", "alter", 
                        "truncate", "exec", "execute", "grant", "revoke", "deny", "backup", 
                        "restore", "shutdown", "use", "go", "declare", "set"
                    };
                    
                    for (String keyword : sqlKeywords) {
                        if (part.toLowerCase().startsWith(keyword)) {
                            return true;
                        }
                    }
                    
                    // Also check for any word followed by whitespace and more content
                    // This catches obfuscated commands
                    if (part.matches("^\\w+\\s+.+")) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
}