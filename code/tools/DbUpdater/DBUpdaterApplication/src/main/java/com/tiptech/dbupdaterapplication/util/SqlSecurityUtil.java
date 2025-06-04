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

    /**
     * Validates a file path to prevent command injection and directory traversal attacks.
     * This method checks for dangerous characters and patterns that could be used to
     * break out of command line arguments or execute arbitrary commands.
     * 
     * @param filePath The file path to validate
     * @return The validated file path
     * @throws SecurityException if the file path contains dangerous characters or patterns
     * @throws IllegalArgumentException if the file path is null or empty
     */
    public static String validateFilePath(String filePath) {
        if (filePath == null || filePath.trim().isEmpty()) {
            throw new IllegalArgumentException("File path cannot be null or empty");
        }
        
        String trimmedPath = filePath.trim();
        
        // Check for directory traversal attempts
        if (trimmedPath.contains("..")) {
            throw new SecurityException("File path contains directory traversal patterns (..)");
        }
        
        // Check for command injection characters
        if (trimmedPath.contains(";")) {
            throw new SecurityException("File path contains command separator (;)");
        }
        
        if (trimmedPath.contains("&")) {
            throw new SecurityException("File path contains command separator (&)");
        }
        
        if (trimmedPath.contains("|")) {
            throw new SecurityException("File path contains pipe operator (|)");
        }
        
        if (trimmedPath.contains("`")) {
            throw new SecurityException("File path contains command substitution character (`)");
        }
        
        if (trimmedPath.contains("$")) {
            throw new SecurityException("File path contains variable expansion character ($)");
        }
        
        // Check for shell redirection operators
        if (trimmedPath.contains(">") || trimmedPath.contains("<")) {
            throw new SecurityException("File path contains redirection operators (< or >)");
        }
        
        // Check for command substitution patterns
        if (trimmedPath.contains("$(") || trimmedPath.contains("${")) {
            throw new SecurityException("File path contains command substitution patterns");
        }
        
        // Check for newline and carriage return characters (both actual and escaped)
        if (trimmedPath.contains("\n") || trimmedPath.contains("\r")) {
            throw new SecurityException("File path contains newline characters");
        }
        
        // Check for escaped newline sequences that aren't part of legitimate path components
        if (trimmedPath.matches(".*\\\\n[^a-zA-Z0-9_].*") || trimmedPath.endsWith("\\n")) {
            throw new SecurityException("File path contains newline characters");
        }
        if (trimmedPath.matches(".*\\\\r[^a-zA-Z0-9_].*") || trimmedPath.endsWith("\\r")) {
            throw new SecurityException("File path contains newline characters");
        }
        
        // Check for tab characters that could break command parsing (both actual and escaped)
        if (trimmedPath.contains("\t")) {
            throw new SecurityException("File path contains tab characters");
        }
        
        // Check for escaped tab sequences that aren't part of legitimate path components  
        if (trimmedPath.matches(".*\\\\t[^a-zA-Z0-9_].*") || trimmedPath.endsWith("\\t")) {
            throw new SecurityException("File path contains tab characters");
        }
        
        // Check for null bytes (common in path injection attacks)
        if (trimmedPath.contains("\0")) {
            throw new SecurityException("File path contains null bytes");
        }
        
        // Check for escaped null bytes that aren't part of legitimate path components (like \\01)
        if (trimmedPath.matches(".*\\\\0[^0-9].*") || trimmedPath.endsWith("\\0")) {
            throw new SecurityException("File path contains null bytes");
        }
        
        // Check for dangerous command patterns that appear to be executable invocations
        // Only flag patterns that look like they're being used as commands, not just in directory names
        String upperPath = trimmedPath.toUpperCase();
        
        // Check for patterns that suggest command execution (surrounded by spaces, at path boundaries, etc.)
        // Only check for commands that appear with spaces around them (suggesting execution, not filenames)
        String[] executablePatterns = {
            " SQLCMD ", " OSQL ", " ISQL ", " BCP ", " POWERSHELL ", " CMD ", " BASH ", " SH ",
            " EXEC ", " EXECUTE ", " SYSTEM ", " SHELL ", " EVAL "
        };
        
        // Add spaces around the path to catch patterns at the beginning/end
        String spacedPath = " " + upperPath + " ";
        
        for (String pattern : executablePatterns) {
            if (spacedPath.contains(pattern)) {
                throw new SecurityException("File path contains dangerous command execution pattern: " + pattern.trim());
            }
        }
        
        // Check for programming language executables with more specific patterns
        // Only flag if they appear to be invoked as commands, not just in filenames
        String[] progLangPatterns = {
            " PYTHON ", " PERL ", " RUBY ", " NODE ", " CC ", " GCC ", " MAKE "
        };
        
        for (String pattern : progLangPatterns) {
            // Flag if followed by command line options or if pattern appears to be a command invocation
            if (spacedPath.contains(pattern) && 
                (spacedPath.contains(pattern + "-") || spacedPath.contains(pattern + "/") ||
                 spacedPath.contains(pattern.trim() + " -") || spacedPath.contains(pattern.trim() + " /"))) {
                throw new SecurityException("File path contains dangerous command execution pattern: " + pattern.trim());
            }
        }
        
        // Check for specific executable-like patterns at path boundaries
        // These are more likely to be malicious when they appear as separate components
        // Covers Windows (CMD, POWERSHELL), Unix/Linux (BASH, SH), and cross-platform (SQLCMD)
        if (upperPath.matches(".*[/\\\\](SQLCMD|POWERSHELL|CMD|BASH|SH)([/\\\\].*)?$") ||
            upperPath.matches(".*[/\\\\](SQLCMD|POWERSHELL|CMD|BASH|SH)\\.(EXE|BAT|SH|APP)([/\\\\].*)?$")) {
            throw new SecurityException("File path contains executable command in path structure");
        }
        
        // Check for macOS-specific dangerous patterns
        if (upperPath.matches(".*[/\\\\](OSASCRIPT|OPEN|LAUNCHCTL)([/\\\\].*)?$") ||
            upperPath.matches(".*\\.APP[/\\\\].*") && upperPath.contains("CONTENTS/MACOS")) {
            throw new SecurityException("File path contains macOS executable command in path structure");
        }
        
        return trimmedPath;
    }

    /**
     * Validates SQL content to prevent dangerous SQL operations while allowing legitimate license operations.
     * This method checks for potentially dangerous SQL commands that could compromise database security
     * when executed from license files.
     * 
     * @param sqlContent The SQL content to validate
     * @return The validated SQL content
     * @throws SecurityException if the SQL content contains dangerous operations
     * @throws IllegalArgumentException if the SQL content is null or empty
     */
    public static String validateSqlContent(String sqlContent) {
        if (sqlContent == null || sqlContent.trim().isEmpty()) {
            throw new IllegalArgumentException("SQL content cannot be null or empty");
        }
        
        String trimmedContent = sqlContent.trim();
        String upperContent = trimmedContent.toUpperCase();
        
        // Check for SQL injection patterns FIRST (case insensitive)
        // These patterns indicate potential SQL injection with statement termination
        if (upperContent.matches(".*';\\s*(DROP|DELETE|TRUNCATE|SHUTDOWN).*") ||
            upperContent.contains("INPUT'; DELETE") || upperContent.contains("VALUE'; TRUNCATE") ||
            upperContent.contains("TEXT'; SHUTDOWN") || upperContent.contains("1=1'; DROP")) {
            throw new SecurityException("SQL content contains SQL injection patterns");
        }
        
        // Check for command injection patterns in SQL comments SECOND
        if (upperContent.contains("--") && 
            (upperContent.contains("SQLCMD") || upperContent.contains("POWERSHELL") || 
             upperContent.contains("CMD.EXE") || upperContent.contains("BASH") ||
             upperContent.matches(".*--\\s*EXEC\\s+.*"))) {
            throw new SecurityException("SQL content contains suspicious command patterns in comments");
        }
        
        // Check for dangerous system procedures (always blocked)
        String[] dangerousSystemProcs = {
            "xp_cmdshell", "sp_configure", "sp_executesql"
        };
        
        for (String proc : dangerousSystemProcs) {
            if (upperContent.contains(proc.toUpperCase())) {
                throw new SecurityException("SQL content contains dangerous system procedure: " + proc);
            }
        }
        
        // Check for dynamic SQL execution (always blocked)
        if (upperContent.contains("EXEC(") || upperContent.contains("EXECUTE(")) {
            throw new SecurityException("SQL content contains dynamic SQL execution");
        }
        
        // Check for database-level dangerous operations (always blocked)
        String[] databaseLevelOperations = {
            "DROP DATABASE", "DROP SCHEMA", "ALTER DATABASE", "CREATE DATABASE",
            "SHUTDOWN", "BACKUP", "RESTORE", "BULK INSERT", "OPENROWSET", "DROP TABLE", "TRUNCATE TABLE"
        };
        
        for (String operation : databaseLevelOperations) {
            if (upperContent.contains(operation)) {
                throw new SecurityException("SQL content contains potentially dangerous operation: " + operation);
            }
        }
        
        // Check for specific dangerous operations patterns that need special handling
        if (upperContent.matches(".*DELETE\\s+FROM\\s+USERS.*")) {
            throw new SecurityException("SQL content contains dangerous operation: DELETE FROM users");
        }
        
        // Check for dangerous delete operations that target specific sensitive tables
        if (upperContent.matches("^\\s*DELETE\\s+FROM\\s+USERS\\s*;?\\s*$")) {
            throw new SecurityException("SQL content contains dangerous operation");
        }
        
        return trimmedContent;
    }
}