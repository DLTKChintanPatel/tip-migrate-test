// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
/*
 * SQL Security Utility for preventing SQL injection attacks
 * Provides validation and sanitization for user-provided SQL queries
 * Shared utility for use across all TipQA modules
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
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
            String actualStart = lowerCaseQuery.substring(0, Math.min(20, lowerCaseQuery.length())).trim();
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_NON_SELECT_CTE_QUERY_ATTEMPTED").replace("%1%", actualStart);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Check for forbidden keywords with context awareness
        String forbiddenKeyword = getForbiddenKeyword(lowerCaseQuery);
        if (forbiddenKeyword != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_QUERY").replace("%1%", forbiddenKeyword);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*")) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_QUERY");
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Block common SQL injection patterns
        String injectionPattern = getSqlInjectionPattern(lowerCaseQuery);
        if (injectionPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_QUERY").replace("%1%", injectionPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Additional validation for dangerous string manipulations
        String dangerousPattern = getDangerousStringPattern(lowerCaseQuery);
        if (dangerousPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_QUERY").replace("%1%", dangerousPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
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
            String actualStart = lowerCaseQuery.substring(0, Math.min(20, lowerCaseQuery.length())).trim();
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_NON_INSERT_QUERY_ATTEMPTED").replace("%1%", actualStart);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // For Oracle BEGIN/END blocks, validate they contain only INSERT and RETURNING clauses
        if (lowerCaseQuery.startsWith("begin")) {
            if (!isValidOracleInsertBlock(lowerCaseQuery)) {
                String errorMessage = PropertyUtil.getString("SQL_SECURITY_INVALID_ORACLE_BEGIN_END_BLOCK_STRUCTURE");
                logger.warn(errorMessage);
                return new SqlValidationResult(false, errorMessage, null);
            }
        }
        
        // Check for forbidden keywords with context awareness for INSERT queries
        String forbiddenInsertKeyword = getForbiddenInsertKeyword(lowerCaseQuery);
        if (forbiddenInsertKeyword != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_FORBIDDEN_KEYWORD_FOUND_IN_INSERT_QUERY").replace("%1%", forbiddenInsertKeyword);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Block multiple statements (semicolon followed by non-whitespace, except for Oracle END;)
        if (lowerCaseQuery.matches(".*;\\s*\\w+.*") && !lowerCaseQuery.matches(".*insert.*returning.*into.*end;?\\s*$")) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_MULTIPLE_STATEMENTS_DETECTED_IN_INSERT_QUERY");
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Block common SQL injection patterns
        String insertInjectionPattern = getSqlInjectionPattern(lowerCaseQuery);
        if (insertInjectionPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_SQL_INJECTION_PATTERN_DETECTED_IN_INSERT_QUERY").replace("%1%", insertInjectionPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Additional validation for dangerous string manipulations
        String insertDangerousPattern = getDangerousStringPattern(lowerCaseQuery);
        if (insertDangerousPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_DANGEROUS_STRING_PATTERN_DETECTED_IN_INSERT_QUERY").replace("%1%", insertDangerousPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        logger.debug("INSERT query validation successful");
        return new SqlValidationResult(true, "INSERT query is valid", trimmedQuery);
    }
    
    /**
     * Checks for forbidden keywords with better context awareness
     */
    private static boolean containsForbiddenKeywords(String query) {
        return getForbiddenKeyword(query) != null;
    }
    
    /**
     * Returns the specific forbidden keyword found in dangerous context, or null if none found
     */
    private static String getForbiddenKeyword(String query) {
        for (String keyword : FORBIDDEN_KEYWORDS) {
            if (isKeywordInDangerousContext(query, keyword)) {
                return keyword;
            }
        }
        return null;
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
        return getSqlInjectionPattern(query) != null;
    }
    
    /**
     * Returns the specific SQL injection pattern found, or null if none found
     */
    private static String getSqlInjectionPattern(String query) {
        if (query.matches(".*['\"]\\s*;.*")) {
            return "Quote followed by semicolon ('; or \";)";
        }
        if (query.matches(".*\\bor\\s+1\\s*=\\s*1\\b.*")) {
            return "Boolean injection pattern (OR 1=1)";
        }
        if (query.matches(".*\\band\\s+1\\s*=\\s*1\\b.*")) {
            return "Boolean injection pattern (AND 1=1)";
        }
        if (query.matches(".*\\bor\\s+['\"].*['\"]\\s*=\\s*['\"].*['\"].*")) {
            return "String comparison injection pattern (OR 'x'='x')";
        }
        if (query.contains("'='")) {
            return "Direct string comparison ('=')";
        }
        if (query.contains("\"=\"")) {
            return "Direct string comparison (\"=\")";
        }
        if (query.matches(".*\\bunion\\s+select\\s+[0-9',\\s]+.*")) {
            return "Suspicious UNION SELECT with numeric/string literals";
        }
        if (query.matches(".*'\\s*\\+\\s*'.*")) {
            return "String concatenation injection pattern (' + ')";
        }
        if (query.matches(".*\"\\s*\\+\\s*\".*")) {
            return "String concatenation injection pattern (\" + \")";
        }
        return null;
    }
    
    /**
     * Checks for dangerous string manipulation patterns
     * Updated to allow legitimate CAST and CONVERT usage
     */
    private static boolean containsDangerousStringPatterns(String query) {
        return getDangerousStringPattern(query) != null;
    }
    
    /**
     * Returns the specific dangerous string pattern found, or null if none found
     */
    private static String getDangerousStringPattern(String query) {
        if (query.matches(".*\\bchar\\s*\\(\\s*[0-9]+\\s*\\).*")) {
            return "CHAR() function with numeric parameter (potential obfuscation)";
        }
        if (query.contains("ascii(")) {
            return "ASCII() function (potential obfuscation)";
        }
        if (query.matches(".*0x[0-9a-f]{8,}.*")) {
            return "Long hexadecimal string (potential obfuscation)";
        }
        if (query.matches(".*cast\\s*\\(\\s*0x[0-9a-f]+.*")) {
            return "CAST function with hexadecimal value (potential obfuscation)";
        }
        if (query.matches(".*convert\\s*\\(\\s*.*char.*0x[0-9a-f]+.*")) {
            return "CONVERT function with CHAR and hexadecimal value (potential obfuscation)";
        }
        return null;
    }
    
    /**
     * Checks for forbidden keywords specifically for INSERT queries
     */
    private static boolean containsForbiddenInsertKeywords(String query) {
        return getForbiddenInsertKeyword(query) != null;
    }
    
    /**
     * Returns the specific forbidden keyword found in dangerous INSERT context, or null if none found
     */
    private static String getForbiddenInsertKeyword(String query) {
        for (String keyword : FORBIDDEN_INSERT_KEYWORDS) {
            if (isKeywordInDangerousInsertContext(query, keyword)) {
                return keyword;
            }
        }
        return null;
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
     * @return ValidationResult containing validation status and sanitized URL
     */
    public static SqlValidationResult validateConnectionUrl(String dbConnUrl) {
        if (dbConnUrl == null || dbConnUrl.trim().isEmpty()) {
            logger.warn("SQL_SECURITY_EMPTY_OR_NULL_DATABASE_CONNECTION_URL_PROVIDED");
            return new SqlValidationResult(false, "SQL_SECURITY_EMPTY_OR_NULL_DATABASE_CONNECTION_URL_PROVIDED", null);
        }
        
        // Check for dangerous characters and injection attempts FIRST (before trimming)
        String dangerousUrlPattern = getDangerousUrlCharacterPattern(dbConnUrl);
        if (dangerousUrlPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_CONNECTION_URL").replace("%1%", dangerousUrlPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        String trimmedUrl = dbConnUrl.trim();

        // Check for basic JDBC URL format (case-sensitive check on original URL)
        if (!trimmedUrl.toLowerCase().startsWith("jdbc:")) {
            String actualStart = trimmedUrl.substring(0, Math.min(20, trimmedUrl.length()));
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_INVALID_JDBC_URL_FORMAT").replace("%1%", actualStart);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }

        // Validate based on database type and URL pattern (on original case to detect uppercase)
        String[] patternError = getDetailedUrlPatternValidationError(trimmedUrl);
        if (patternError != null) {
            // patternError[0] = error key, patternError[1+] = parameters for message
            String errorKey = patternError[0];
            String errorMessage;

            // Format error message with specific details
            errorMessage = PropertyUtil.getString(errorKey);

            // Replace parameters in the message
            for (int i = 1; i < patternError.length; i++) {
                errorMessage = errorMessage.replace("%" + i + "%", patternError[i]);
            }

            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Sanitize URL by removing potentially dangerous parameters and convert to lowercase
        String sanitizedUrl = sanitizeConnectionUrlParameters(trimmedUrl).toLowerCase();

        logger.debug("Connection URL validation successful");
        return new SqlValidationResult(true, "Connection URL is valid", sanitizedUrl);
    }
    
    /**
     * Validates URL pattern and returns detailed error information with specific positions and characters
     *
     * @param url the database connection URL to validate (original case, will be checked case-sensitively)
     * @return String array: [0]=error_key, [1..n]=parameters for message; null if valid
     */
    private static String[] getDetailedUrlPatternValidationError(String url) {
        // Step 1: Must start with jdbc:
        if (!url.startsWith("jdbc:")) {
            return new String[]{"SQL_SECURITY_URL_MISSING_JDBC_PREFIX"};
        }

        // Step 2: Must have basic structure jdbc:protocol:details
        // Allow multi-segment protocols like jdbc:datadirect:ddhybrid or jdbc:oracle:thin
        if (!url.matches("jdbc:[a-z0-9]+(:[a-z0-9]+)*:.*")) {
            // Find the invalid character or pattern in protocol
            int thirdColon = findNthOccurrence(url, ':', 3);
            if (thirdColon == -1) thirdColon = url.length();
            String protocolPortion = url.substring(0, Math.min(thirdColon, 60));

            // Find first invalid character (must be lowercase letter, digit, or colon)
            char invalidChar = ' ';
            for (int i = 5; i < protocolPortion.length(); i++) {
                char c = protocolPortion.charAt(i);
                // Valid characters: lowercase letters (a-z), digits (0-9), and colons (:)
                boolean isValid = c == ':' || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
                if (!isValid) {
                    invalidChar = c;
                    break;
                }
            }

            // Format character display - add "(space)" clarification if it's a space
            String charDisplay = invalidChar == ' ' ? "' ' (space)" : "'" + invalidChar + "'";

            return new String[]{
                "SQL_SECURITY_URL_INVALID_PROTOCOL_CHAR",
                charDisplay,
                protocolPortion
            };
        }

        // Step 2b: Check for uppercase letters anywhere in the main URL (before parameters)
        // Extract main URL before parameters (before ? or ;)
        int uppercaseCheckEnd = url.length();
        int paramQuestionPos = url.indexOf('?');
        int paramSemicolonPos = url.indexOf(';');
        if (paramQuestionPos > 0 && paramQuestionPos < uppercaseCheckEnd) uppercaseCheckEnd = paramQuestionPos;
        if (paramSemicolonPos > 0 && paramSemicolonPos < uppercaseCheckEnd) uppercaseCheckEnd = paramSemicolonPos;

        String mainUrl = url.substring(0, uppercaseCheckEnd);
        for (int i = 0; i < mainUrl.length(); i++) {
            char c = mainUrl.charAt(i);
            if (Character.isUpperCase(c)) {
                // Found uppercase letter - extract portion for error message
                int start = Math.max(0, i - 10);
                int end = Math.min(mainUrl.length(), i + 20);
                String portion = mainUrl.substring(start, end);

                return new String[]{
                    "SQL_SECURITY_URL_INVALID_PROTOCOL_CHAR",
                    "'" + c + "'",
                    portion
                };
            }
        }

        // Step 3: Check for common dangerous properties
        String lowerUrl = url.toLowerCase();

        // Block dangerous MySQL/MariaDB file loading
        if (lowerUrl.contains("allowloadlocalinfile=true")) {
            int pos = lowerUrl.indexOf("allowloadlocalinfile=true");
            return new String[]{
                "SQL_SECURITY_URL_DANGEROUS_PARAM_AT",
                "allowLoadLocalInfile=true",
                String.valueOf(pos),
                "enables local file loading which can read sensitive files from the server"
            };
        }

        // Block autoDeserialize vulnerabilities
        if (lowerUrl.contains("autodeserialize=true")) {
            int pos = lowerUrl.indexOf("autodeserialize=true");
            return new String[]{
                "SQL_SECURITY_URL_DANGEROUS_PARAM_AT",
                "autoDeserialize=true",
                String.valueOf(pos),
                "enables automatic deserialization which can execute arbitrary code"
            };
        }

        // Step 4: Block path traversal
        String traversalSeq = null;
        int traversalPos = -1;
        if (url.contains("../")) {
            traversalSeq = "../";
            traversalPos = url.indexOf("../");
        } else if (url.contains("..\\")) {
            traversalSeq = "..\\";
            traversalPos = url.indexOf("..\\");
        }

        if (traversalSeq != null) {
            return new String[]{
                "SQL_SECURITY_URL_PATH_TRAVERSAL_AT",
                traversalSeq,
                String.valueOf(traversalPos)
            };
        }

        // Step 5: Block command injection characters (except in valid parameter context)
        char dangerousChar = 0;
        int dangerousPos = -1;
        String dangerousDesc = "";

        if (url.contains("|")) {
            dangerousChar = '|';
            dangerousPos = url.indexOf('|');
            dangerousDesc = "pipe character used for command chaining";
        } else if (url.contains("`")) {
            dangerousChar = '`';
            dangerousPos = url.indexOf('`');
            dangerousDesc = "backtick used for command substitution";
        } else if (url.contains("$")) {
            dangerousChar = '$';
            dangerousPos = url.indexOf('$');
            dangerousDesc = "dollar sign used for variable expansion";
        }

        if (dangerousChar != 0) {
            // Format character display - add "(space)" clarification if it's a space
            String charDisplay = dangerousChar == ' ' ? "' ' (space)" : "'" + dangerousChar + "'";

            return new String[]{
                "SQL_SECURITY_URL_DANGEROUS_CHAR_FOUND",
                charDisplay,
                String.valueOf(dangerousPos),
                dangerousDesc
            };
        }

        // Step 6: Ensure host portion doesn't have spaces (common injection technique)
        // Check the entire URL after "jdbc:" for spaces before ; or ?
        // This catches spaces in host/protocol/path portions
        int semicolonPos = url.indexOf(';');
        int questionPos = url.indexOf('?');
        int endPos = url.length();

        if (semicolonPos > 0) {
            endPos = semicolonPos;
        }
        if (questionPos > 0 && questionPos < endPos) {
            endPos = questionPos;
        }

        String beforeParams = url.substring(5, endPos); // Skip "jdbc:" prefix
        int spacePos = beforeParams.indexOf(' ');

        if (spacePos != -1) {
            // Determine if space is in protocol or host portion
            int actualSpacePos = spacePos + 5; // Add back the "jdbc:" offset
            int hostStart = url.indexOf("://");
            if (hostStart == -1) hostStart = url.indexOf("@");
            if (hostStart == -1) hostStart = 5; // Default to after jdbc:

            String errorKey;
            String portion;

            if (actualSpacePos < hostStart) {
                // Space is in protocol portion
                errorKey = "SQL_SECURITY_URL_SPACE_FOUND_IN_PROTOCOL";
                int protocolEnd = Math.min(hostStart, endPos);
                portion = url.substring(5, protocolEnd);
            } else {
                // Space is in host portion
                errorKey = "SQL_SECURITY_URL_SPACE_FOUND_IN_HOST";
                int hostEnd = Math.min(endPos, url.length());
                portion = url.substring(hostStart, hostEnd);
            }

            return new String[]{
                errorKey,
                String.valueOf(actualSpacePos),
                portion
            };
        }

        return null; // Valid - no errors
    }

    /**
     * Helper method to find nth occurrence of a character
     */
    private static int findNthOccurrence(String str, char ch, int n) {
        int pos = -1;
        for (int i = 0; i < n; i++) {
            pos = str.indexOf(ch, pos + 1);
            if (pos == -1) return -1;
        }
        return pos;
    }
    
    /**
     * Checks for dangerous characters that could be used for injection
     */
    private static boolean containsDangerousUrlCharacters(String url) {
        return getDangerousUrlCharacterPattern(url) != null;
    }
    
    /**
     * Returns the specific dangerous URL character pattern found, or null if none found
     */
    private static String getDangerousUrlCharacterPattern(String url) {
        String lowerUrl = url.toLowerCase();
        
        // Check for script injection attempts
        if (url.matches(".*[<>\"'\\\\].*")) {
            return "HTML/Script injection characters found (<, >, \", ', \\)";
        }
        if (lowerUrl.contains("javascript:")) {
            return "JavaScript protocol detected (javascript:)";
        }
        if (lowerUrl.contains("vbscript:")) {
            return "VBScript protocol detected (vbscript:)";
        }
        if (lowerUrl.contains("data:")) {
            return "Data protocol detected (data:)";
        }
        if (lowerUrl.contains("file:")) {
            return "File protocol detected (file:)";
        }
        
        // Check for control characters (including null character)
        // Allow space (0x20) but block other control characters
        for (int i = 0; i < url.length(); i++) {
            char c = url.charAt(i);
            if (c < 0x20 || c == 0x7F) {
                return "Control character found at position " + i + ": ASCII code " + (int)c;
            }
        }
        
        // Check for SQL injection patterns in URL - look for semicolon followed by SQL keywords
        if (lowerUrl.contains(";")) {
            if (lowerUrl.contains("drop")) {
                return "SQL injection pattern detected: semicolon followed by DROP keyword";
            }
            if (lowerUrl.contains("delete")) {
                return "SQL injection pattern detected: semicolon followed by DELETE keyword";
            }
            if (lowerUrl.contains("insert")) {
                return "SQL injection pattern detected: semicolon followed by INSERT keyword";
            }
            if (lowerUrl.contains("update")) {
                return "SQL injection pattern detected: semicolon followed by UPDATE keyword";
            }
            if (lowerUrl.contains("create")) {
                return "SQL injection pattern detected: semicolon followed by CREATE keyword";
            }
            if (lowerUrl.contains("alter")) {
                return "SQL injection pattern detected: semicolon followed by ALTER keyword";
            }
            if (lowerUrl.contains("exec") || lowerUrl.contains("execute")) {
                return "SQL injection pattern detected: semicolon followed by EXEC/EXECUTE keyword";
            }
        }
        
        return null;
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
        String dangerousServiceUrlPattern = getDangerousUrlCharacterPattern(serviceUrl);
        if (dangerousServiceUrlPattern != null) {
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_DANGEROUS_CHARACTERS_FOUND_IN_SERVICE_URL").replace("%1%", dangerousServiceUrlPattern);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        String trimmedUrl = serviceUrl.trim();
        String lowerCaseUrl = trimmedUrl.toLowerCase();
        
        // Check for valid HTTP/HTTPS format
        if (!lowerCaseUrl.startsWith("http://") && !lowerCaseUrl.startsWith("https://")) {
            String actualStart = lowerCaseUrl.substring(0, Math.min(20, lowerCaseUrl.length()));
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_INVALID_SERVICE_URL_FORMAT").replace("%1%", actualStart);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
        }
        
        // Validate URL pattern for known service types
        if (!isValidServiceUrlPattern(lowerCaseUrl, serviceType)) {
            String urlSample = lowerCaseUrl.substring(0, Math.min(50, lowerCaseUrl.length()));
            String errorMessage = PropertyUtil.getString("SQL_SECURITY_INVALID_SERVICE_URL_PATTERN_FOR_TYPE").replace("%1%", serviceType).replace("%2%", urlSample);
            logger.warn(errorMessage);
            return new SqlValidationResult(false, errorMessage, null);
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
