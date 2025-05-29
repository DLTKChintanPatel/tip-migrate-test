package com.tiptech.dbupdaterapplication.util;

/**
 * Utility class for SQL security operations including validation and escaping.
 * Provides methods for validating usernames and passwords, and escaping SQL identifiers
 * for both SQL Server and Oracle databases.
 */
public class SqlSecurityUtil {
    
    /**
     * Validates a database username for security and format compliance.
     * 
     * @param username The username to validate
     * @throws IllegalArgumentException if the username is invalid
     */
    public static void validateUsername(String username) {
        if (username == null || username.trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be null or empty");
        }
        
        String trimmedUsername = username.trim();
        
        // Check length constraints (SQL Server identifier limits)
        if (trimmedUsername.length() < 1 || trimmedUsername.length() > 128) {
            throw new IllegalArgumentException("Username must be between 1 and 128 characters");
        }
        
        // Check for valid characters: letters, digits, underscore, at sign, number sign, dollar sign
        // First character must be letter, underscore, at sign, or number sign
        if (!trimmedUsername.matches("^[a-zA-Z_@#][a-zA-Z0-9_@#$]*$")) {
            throw new IllegalArgumentException("Username contains invalid characters. Only letters, digits, underscore, @, #, and $ are allowed. Must start with letter, underscore, @, or #");
        }
        
        // Check for SQL Server reserved words and dangerous patterns
        String upperUsername = trimmedUsername.toUpperCase();
        String[] reservedWords = {
            "SELECT", "INSERT", "UPDATE", "DELETE", "DROP", "CREATE", "ALTER", "EXEC", "EXECUTE",
            "UNION", "OR", "AND", "XP_CMDSHELL", "SP_", "XP_", "OPENROWSET", "BULK"
        };
        
        for (String reserved : reservedWords) {
            if (upperUsername.contains(reserved)) {
                throw new IllegalArgumentException("Username contains reserved SQL keywords or dangerous patterns");
            }
        }
        
        // Check for dangerous characters that could be used in injection
        if (trimmedUsername.contains("'") || trimmedUsername.contains("\"") || 
            trimmedUsername.contains(";") || trimmedUsername.contains("--") ||
            trimmedUsername.contains("/*") || trimmedUsername.contains("*/") ||
            trimmedUsername.contains("\\") || trimmedUsername.contains("[") ||
            trimmedUsername.contains("]")) {
            throw new IllegalArgumentException("Username contains dangerous characters");
        }
    }

    /**
     * Validates a database password for security compliance.
     * 
     * @param password The password to validate
     * @throws IllegalArgumentException if the password is invalid
     */
    public static void validatePassword(String password) {
        if (password == null || password.isEmpty()) {
            throw new IllegalArgumentException("Password cannot be null or empty");
        }
        
        // Check length constraints
        if (password.length() < 8 || password.length() > 128) {
            throw new IllegalArgumentException("Password must be between 8 and 128 characters");
        }
        
        // Check for dangerous characters that could break SQL syntax
        if (password.contains("'")) {
            throw new IllegalArgumentException("Password cannot contain single quotes");
        }
        
        // Check for SQL injection patterns
        String upperPassword = password.toUpperCase();
        String[] dangerousPatterns = {
            "';", "--", "/*", "*/", "XP_CMDSHELL", "SP_CONFIGURE", 
            "OPENROWSET", "BULK", "EXEC", "EXECUTE"
        };
        
        for (String pattern : dangerousPatterns) {
            if (upperPassword.contains(pattern)) {
                throw new IllegalArgumentException("Password contains dangerous SQL patterns");
            }
        }
        
        // Ensure password contains only printable ASCII characters (excluding single quote)
        if (!password.matches("^[\\x20-\\x7E&&[^']]*$")) {
            throw new IllegalArgumentException("Password contains invalid characters. Only printable ASCII characters (except single quote) are allowed");
        }
    }

    /**
     * Escapes a SQL Server identifier by wrapping it in square brackets and doubling any existing closing brackets.
     * 
     * @param identifier The identifier to escape
     * @return The escaped identifier
     */
    public static String escapeSqlIdentifier(String identifier) {
        // SQL Server identifier escaping using square brackets
        // Double any existing closing brackets
        return "[" + identifier.replace("]", "]]") + "]";
    }

    /**
     * Escapes a SQL Server string value by doubling single quotes.
     * 
     * @param value The string value to escape
     * @return The escaped string value
     */
    public static String escapeSqlString(String value) {
        // Escape single quotes by doubling them
        return value.replace("'", "''");
    }

    /**
     * Escapes an Oracle identifier by wrapping it in double quotes and doubling any existing double quotes.
     * 
     * @param identifier The identifier to escape
     * @return The escaped identifier
     */
    public static String escapeOracleIdentifier(String identifier) {
        // Oracle identifier escaping using double quotes
        return "\"" + identifier.replace("\"", "\"\"") + "\"";
    }

    /**
     * Escapes an Oracle string value by doubling double quotes.
     * 
     * @param value The string value to escape
     * @return The escaped string value
     */
    public static String escapeOracleString(String value) {
        // For Oracle, escape double quotes in password strings
        return value.replace("\"", "\"\"");
    }

    /**
     * Validates and sanitizes hostname/connection string input to prevent injection attacks.
     * 
     * @param hostName The hostname or connection string to validate
     * @return The sanitized hostname
     * @throws IllegalArgumentException if the hostname is invalid or contains dangerous patterns
     */
    public static String validateAndSanitizeHostName(String hostName) {
        if (hostName == null || hostName.trim().isEmpty()) {
            throw new IllegalArgumentException("Host name cannot be null or empty");
        }
        
        String trimmedHostName = hostName.trim();
        
        // Check for dangerous characters that could be used in connection string injection
        if (trimmedHostName.contains(";") || trimmedHostName.contains("'") || 
            trimmedHostName.contains("\"") || trimmedHostName.contains("--") ||
            trimmedHostName.contains("/*") || trimmedHostName.contains("*/") ||
            trimmedHostName.contains("\\") || trimmedHostName.contains("\n") ||
            trimmedHostName.contains("\r") || trimmedHostName.contains("\t")) {
            throw new IllegalArgumentException("Host name contains dangerous characters");
        }
        
        // Check for SQL injection patterns in connection strings
        String upperHostName = trimmedHostName.toUpperCase();
        String[] dangerousPatterns = {
            "EXEC", "EXECUTE", "DROP", "DELETE", "INSERT", "UPDATE", "CREATE", "ALTER",
            "XP_CMDSHELL", "SP_CONFIGURE", "OPENROWSET", "BULK"
        };
        
        for (String pattern : dangerousPatterns) {
            if (upperHostName.contains(pattern)) {
                throw new IllegalArgumentException("Host name contains dangerous SQL patterns");
            }
        }
        
        return trimmedHostName;
    }

    /**
     * Validates and sanitizes database name input.
     * 
     * @param databaseName The database name to validate
     * @return The sanitized database name
     * @throws IllegalArgumentException if the database name is invalid
     */
    public static String validateAndSanitizeDatabaseName(String databaseName) {
        if (databaseName == null || databaseName.trim().isEmpty()) {
            // Database name can be null for new database creation
            return databaseName;
        }
        
        String trimmedDatabaseName = databaseName.trim();
        
        // Check length constraints
        if (trimmedDatabaseName.length() > 128) {
            throw new IllegalArgumentException("Database name must be 128 characters or less");
        }
        
        // Check for valid characters: letters, digits, underscore
        if (!trimmedDatabaseName.matches("^[a-zA-Z][a-zA-Z0-9_]*$")) {
            throw new IllegalArgumentException("Database name contains invalid characters. Only letters, digits, and underscore are allowed. Must start with a letter");
        }
        
        // Check for dangerous characters
        if (trimmedDatabaseName.contains("'") || trimmedDatabaseName.contains("\"") || 
            trimmedDatabaseName.contains(";") || trimmedDatabaseName.contains("--") ||
            trimmedDatabaseName.contains("/*") || trimmedDatabaseName.contains("*/") ||
            trimmedDatabaseName.contains("\\") || trimmedDatabaseName.contains("[") ||
            trimmedDatabaseName.contains("]")) {
            throw new IllegalArgumentException("Database name contains dangerous characters");
        }
        
        return trimmedDatabaseName;
    }

    /**
     * Validates database type selection.
     * 
     * @param databaseType The database type to validate
     * @return The validated database type
     * @throws IllegalArgumentException if the database type is invalid
     */
    public static String validateDatabaseType(String databaseType) {
        if (databaseType == null || databaseType.trim().isEmpty()) {
            throw new IllegalArgumentException("Database type cannot be null or empty");
        }
        
        String trimmedType = databaseType.trim();
        
        // Only allow expected database types
        if (!trimmedType.equalsIgnoreCase("oracle") && !trimmedType.equalsIgnoreCase("mssql")) {
            throw new IllegalArgumentException("Invalid database type. Only 'oracle' and 'mssql' are supported");
        }
        
        return trimmedType;
    }
}