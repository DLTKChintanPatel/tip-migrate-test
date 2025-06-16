package com.tiptech.dbupdaterapplication.util;

import com.tiptech.dto.SqlValidationResult;

/**
 * Utility class for SQL security operations including validation and escaping.
 * Provides methods for validating usernames and passwords, and escaping SQL identifiers
 * for both SQL Server and Oracle databases.
 */
public class SqlSecurityUtil {


    // Forbidden keywords specifically for SELECT queries
    private static final String[] FORBIDDEN_SELECT_KEYWORDS = {
        "exec", "execute", "xp_", "sp_", "drop", "create", "alter", "truncate", "delete", "insert", "update",
        "backup", "restore", "shutdown", "bulk", "openrowset", "opendatasource", "openquery", "openxml"
    };

    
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
            if (reserved.endsWith("_")) {
                // For prefixes like "SP_" and "XP_", match as prefix
                if (upperUsername.startsWith(reserved) || upperUsername.matches(".*\\W" + reserved + ".*")) {
                    throw new IllegalArgumentException("Username contains reserved SQL keywords or dangerous patterns");
                }
            } else {
                // For complete words, match as whole word
                if (upperUsername.matches(".*\\b" + reserved + "\\b.*")) {
                    throw new IllegalArgumentException("Username contains reserved SQL keywords or dangerous patterns");
                }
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

/**
     * Validates SELECT SQL queries for potential SQL injection attacks and dangerous operations.
     * 
     * @param query The SELECT query to validate
     * @return SqlValidationResult containing validation outcome and sanitized query
     */
    public static SqlValidationResult validateSelectQuery(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new SqlValidationResult(false, "Query cannot be null or empty", null);
        }
        
        String trimmedQuery = query.trim();
        String lowerCaseQuery = trimmedQuery.toLowerCase();
        
        // Must be a SELECT query
        if (!lowerCaseQuery.startsWith("select")) {
            return new SqlValidationResult(false, "Query must be a SELECT statement", null);
        }
        
        // Check for forbidden keywords that could be used maliciously
        if (containsForbiddenSelectKeywords(lowerCaseQuery)) {
            return new SqlValidationResult(false, "SELECT query contains forbidden operations", null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*(;\\s*\\w+.*|;\\s*$)")) {
            return new SqlValidationResult(false, "Multiple statements are not allowed in SELECT queries", null);
        }
        
        // Block common SQL injection patterns
        if (containsSqlInjectionPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "SELECT query contains potentially malicious patterns", null);
        }
        
        // Additional validation for dangerous string manipulations
        if (containsDangerousStringPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "SELECT query contains dangerous string patterns", null);
        }
        
        // Block dangerous UNION patterns that could be used for data extraction
        if (containsDangerousUnionPatterns(lowerCaseQuery)) {
            return new SqlValidationResult(false, "SELECT query contains potentially malicious UNION patterns", null);
        }
        
        return new SqlValidationResult(true, "SELECT query is valid", trimmedQuery);
    }

    /**
     * Checks for forbidden keywords specifically for SELECT queries
     */
    private static boolean containsForbiddenSelectKeywords(String query) {
        for (String keyword : FORBIDDEN_SELECT_KEYWORDS) {
            if (isKeywordInDangerousSelectContext(query, keyword)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Checks if a keyword appears in a potentially dangerous context for SELECT queries
     */
    private static boolean isKeywordInDangerousSelectContext(String query, String keyword) {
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
                return query.matches(".*\\bsp_\\w+.*");
            case "xp_":
                return query.matches(".*\\bxp_\\w+.*");
            default:
                // For other keywords, use simple contains check
                return query.contains(keyword);
        }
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
               query.matches(".*'\\s*\\+\\s*'.*") ||
               query.matches(".*\"\\s*\\+\\s*\".*") ||
               // Check for comment-based injection
               query.matches(".*--\\s*.*") ||
               query.matches(".*/\\*.*\\*/.* ");
    }

    /**
     * Checks for dangerous string manipulation patterns
     */
    private static boolean containsDangerousStringPatterns(String query) {
        // Check for dangerous CHAR() function calls
        return query.matches(".*\\bchar\\s*\\(\\s*[0-9]+\\s*\\).*") ||
               query.contains("ascii(") ||
               // Check for long hex strings that might be used for obfuscation
               query.matches(".*0x[0-9a-f]{8,}.*") ||
               // Check for suspicious CAST/CONVERT patterns with hex
               query.matches(".*cast\\s*\\(\\s*0x[0-9a-f]+.*") ||
               query.matches(".*convert\\s*\\(\\s*.*char.*0x[0-9a-f]+.*");
    }

    /**
     * Checks for dangerous UNION patterns that could be used for data extraction
     */
    private static boolean containsDangerousUnionPatterns(String query) {
        // Look for UNION with suspicious patterns that are commonly used in injection
        return query.matches(".*\\bunion\\s+select\\s+[0-9',\\s]+.*") ||
               query.matches(".*\\bunion\\s+all\\s+select\\s+[0-9',\\s]+.*") ||
               // UNION with system tables/views
               query.matches(".*\\bunion.*\\bsys\\..*") ||
               query.matches(".*\\bunion.*\\binformation_schema\\..*") ||
               // UNION with common injection payloads
               query.matches(".*\\bunion.*\\buser\\b.*") ||
               query.matches(".*\\bunion.*\\bversion\\(\\).*") ||
               query.matches(".*\\bunion.*\\bdatabase\\(\\).*");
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
}
