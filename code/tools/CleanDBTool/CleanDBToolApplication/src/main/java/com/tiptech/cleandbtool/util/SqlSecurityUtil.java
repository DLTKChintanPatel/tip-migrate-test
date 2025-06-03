package com.tiptech.cleandbtool.util;

/**
 * Utility class for SQL security validation and sanitization
 * Provides connection URL validation to prevent Connection String Injection attacks
 */
public class SqlSecurityUtil {
    
    /**
     * Result class for validation operations
     */
    public static class ValidationResult {
        private final boolean valid;
        private final String errorMessage;
        private final String sanitizedUrl;
        
        public ValidationResult(boolean valid, String errorMessage, String sanitizedUrl) {
            this.valid = valid;
            this.errorMessage = errorMessage;
            this.sanitizedUrl = sanitizedUrl;
        }
        
        public boolean isValid() {
            return valid;
        }
        
        public String getErrorMessage() {
            return errorMessage;
        }
        
        public String getSanitizedUrl() {
            return sanitizedUrl;
        }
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
}