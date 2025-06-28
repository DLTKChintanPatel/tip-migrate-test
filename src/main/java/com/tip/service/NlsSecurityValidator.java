package com.tip.service;

import com.tip.config.NlsConfigurationProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Pattern;

/**
 * Security validator for NLS queries
 * Prevents SQL injection, XSS, and other security threats
 */
@Service
public class NlsSecurityValidator {

    private static final Logger logger = LoggerFactory.getLogger(NlsSecurityValidator.class);

    private final NlsConfigurationProperties config;

    // SQL injection patterns
    private static final List<Pattern> SQL_INJECTION_PATTERNS = List.of(
        Pattern.compile("(?i).*('|(\\-\\-)|(;)|(\\|)|(\\*)|(%))", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(union|select|insert|delete|update|drop|create|alter|exec|execute)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(script|javascript|vbscript|onload|onerror|onclick)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(xp_|sp_|fn_|sys\\.|information_schema)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(cast|convert|char|ascii|substring|len|right|left)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(waitfor|delay|benchmark|sleep)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(0x[0-9a-f]+)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(\\bor\\b|\\band\\b)\\s*(\\d+\\s*=\\s*\\d+|'.*'\\s*=\\s*'.*')", Pattern.CASE_INSENSITIVE)
    );

    // XSS patterns
    private static final List<Pattern> XSS_PATTERNS = List.of(
        Pattern.compile("(?i).*<\\s*script[^>]*>.*</\\s*script\\s*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*<\\s*iframe[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*<\\s*object[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*<\\s*embed[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*<\\s*applet[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*javascript\\s*:", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*vbscript\\s*:", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*on\\w+\\s*=", Pattern.CASE_INSENSITIVE)
    );

    // Command injection patterns
    private static final List<Pattern> COMMAND_INJECTION_PATTERNS = List.of(
        Pattern.compile("(?i).*(\\||&|;|\\$|`|\\\\|>|<)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(cmd|powershell|bash|sh|exec|eval|system)", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i).*(\\.\\.[\\\\/]|\\.\\.\\\\|\\.\\.%2f|\\.\\.%5c)", Pattern.CASE_INSENSITIVE)
    );

    // Suspicious character patterns
    private static final Pattern EXCESSIVE_SPECIAL_CHARS = Pattern.compile("[^\\w\\s\\-_.,!?()\\[\\]{}:;\"'@#$%+=]{3,}");
    private static final Pattern REPEATED_CHARS = Pattern.compile("(.)\\1{10,}");
    private static final Pattern ENCODED_CHARS = Pattern.compile("(%[0-9a-f]{2}|&#x?[0-9a-f]+;|\\\\u[0-9a-f]{4})", Pattern.CASE_INSENSITIVE);

    @Autowired
    public NlsSecurityValidator(NlsConfigurationProperties config) {
        this.config = config;
    }

    /**
     * Validate a natural language query for security threats
     */
    public boolean validateQuery(String query, String moduleType) {
        if (query == null || query.trim().isEmpty()) {
            return false;
        }

        try {
            // Check query length
            if (query.length() > config.getSecurity().getMaxQueryLength()) {
                logger.warn("Query exceeds maximum length: {} characters", query.length());
                return false;
            }

            // Check for SQL injection patterns
            if (containsSqlInjection(query)) {
                logger.warn("SQL injection attempt detected in query: {}", sanitizeForLogging(query));
                return false;
            }

            // Check for XSS patterns
            if (containsXss(query)) {
                logger.warn("XSS attempt detected in query: {}", sanitizeForLogging(query));
                return false;
            }

            // Check for command injection
            if (containsCommandInjection(query)) {
                logger.warn("Command injection attempt detected in query: {}", sanitizeForLogging(query));
                return false;
            }

            // Check for suspicious patterns
            if (containsSuspiciousPatterns(query)) {
                logger.warn("Suspicious patterns detected in query: {}", sanitizeForLogging(query));
                return false;
            }

            // Check for excessive special characters
            if (hasExcessiveSpecialCharacters(query)) {
                logger.warn("Excessive special characters in query: {}", sanitizeForLogging(query));
                return false;
            }

            // Check character encoding attacks
            if (containsEncodingAttacks(query)) {
                logger.warn("Encoding attack detected in query: {}", sanitizeForLogging(query));
                return false;
            }

            return true;

        } catch (Exception e) {
            logger.error("Error validating query security", e);
            return false; // Fail closed on validation errors
        }
    }

    /**
     * Validate field value for security threats
     */
    public boolean validateFieldValue(String fieldName, Object value) {
        if (value == null) {
            return true;
        }

        String stringValue = value.toString();

        // Basic length check
        if (stringValue.length() > 1000) {
            logger.warn("Field value exceeds maximum length: {} for field: {}", stringValue.length(), fieldName);
            return false;
        }

        // Check for injection patterns in field values
        if (containsSqlInjection(stringValue) || 
            containsXss(stringValue) || 
            containsCommandInjection(stringValue)) {
            logger.warn("Security threat detected in field {}: {}", fieldName, sanitizeForLogging(stringValue));
            return false;
        }

        return true;
    }

    /**
     * Sanitize query for safe logging
     */
    public String sanitizeQuery(String query) {
        if (query == null) {
            return null;
        }

        // Remove potential threats for logging
        String sanitized = query.replaceAll("(?i)(password|secret|key|token)\\s*[=:]\\s*\\S+", "$1=***");
        sanitized = sanitized.replaceAll("[<>\"'&]", "_");
        
        // Truncate if too long
        if (sanitized.length() > 200) {
            sanitized = sanitized.substring(0, 200) + "...";
        }

        return sanitized;
    }

    /**
     * Check for SQL injection patterns
     */
    private boolean containsSqlInjection(String input) {
        return SQL_INJECTION_PATTERNS.stream().anyMatch(pattern -> pattern.matcher(input).matches());
    }

    /**
     * Check for XSS patterns
     */
    private boolean containsXss(String input) {
        return XSS_PATTERNS.stream().anyMatch(pattern -> pattern.matcher(input).matches());
    }

    /**
     * Check for command injection patterns
     */
    private boolean containsCommandInjection(String input) {
        return COMMAND_INJECTION_PATTERNS.stream().anyMatch(pattern -> pattern.matcher(input).matches());
    }

    /**
     * Check for suspicious patterns
     */
    private boolean containsSuspiciousPatterns(String input) {
        // Check for repeated characters (potential buffer overflow)
        if (REPEATED_CHARS.matcher(input).find()) {
            return true;
        }

        // Check for binary data patterns
        if (containsBinaryData(input)) {
            return true;
        }

        // Check for null bytes
        if (input.contains("\0")) {
            return true;
        }

        // Check for control characters
        for (char c : input.toCharArray()) {
            if (Character.isISOControl(c) && c != '\t' && c != '\n' && c != '\r') {
                return true;
            }
        }

        return false;
    }

    /**
     * Check for excessive special characters
     */
    private boolean hasExcessiveSpecialCharacters(String input) {
        if (EXCESSIVE_SPECIAL_CHARS.matcher(input).find()) {
            return true;
        }

        // Calculate ratio of special characters
        long specialCharCount = input.chars()
            .filter(c -> !Character.isLetterOrDigit(c) && !Character.isWhitespace(c))
            .count();

        double ratio = (double) specialCharCount / input.length();
        return ratio > 0.4; // More than 40% special characters
    }

    /**
     * Check for encoding attacks
     */
    private boolean containsEncodingAttacks(String input) {
        // Check for URL encoding attacks
        if (ENCODED_CHARS.matcher(input).find()) {
            String decoded = decodeBasicEntities(input);
            // Re-validate decoded content
            return containsSqlInjection(decoded) || 
                   containsXss(decoded) || 
                   containsCommandInjection(decoded);
        }

        return false;
    }

    /**
     * Check for binary data
     */
    private boolean containsBinaryData(String input) {
        // Check for high ratio of non-printable characters
        long nonPrintableCount = input.chars()
            .filter(c -> c < 32 || c > 126)
            .filter(c -> c != '\t' && c != '\n' && c != '\r')
            .count();

        double ratio = (double) nonPrintableCount / input.length();
        return ratio > 0.1; // More than 10% non-printable characters
    }

    /**
     * Basic entity decoding for validation
     */
    private String decodeBasicEntities(String input) {
        return input.replaceAll("&lt;", "<")
                   .replaceAll("&gt;", ">")
                   .replaceAll("&quot;", "\"")
                   .replaceAll("&apos;", "'")
                   .replaceAll("&amp;", "&")
                   .replaceAll("%3C", "<")
                   .replaceAll("%3E", ">")
                   .replaceAll("%22", "\"")
                   .replaceAll("%27", "'")
                   .replaceAll("%26", "&");
    }

    /**
     * Sanitize string for safe logging
     */
    private String sanitizeForLogging(String input) {
        if (input == null) {
            return "null";
        }

        String sanitized = input.replaceAll("[\\p{Cntrl}&&[^\r\n\t]]", "?");
        if (sanitized.length() > 100) {
            sanitized = sanitized.substring(0, 100) + "...";
        }
        return sanitized;
    }

    /**
     * Validate module type
     */
    public boolean validateModuleType(String moduleType) {
        if (moduleType == null || moduleType.trim().isEmpty()) {
            return false;
        }

        // Check format: only uppercase letters, 2-5 characters
        return moduleType.matches("^[A-Z]{2,5}$");
    }

    /**
     * Get security validation report
     */
    public SecurityValidationReport validateWithDetails(String query, String moduleType) {
        SecurityValidationReport report = new SecurityValidationReport();
        
        if (query == null || query.trim().isEmpty()) {
            report.addError("Query is null or empty");
            return report;
        }

        // Length validation
        if (query.length() > config.getSecurity().getMaxQueryLength()) {
            report.addError("Query exceeds maximum length of " + config.getSecurity().getMaxQueryLength() + " characters");
        }

        // Security pattern checks
        if (containsSqlInjection(query)) {
            report.addError("SQL injection patterns detected");
        }

        if (containsXss(query)) {
            report.addError("Cross-site scripting patterns detected");
        }

        if (containsCommandInjection(query)) {
            report.addError("Command injection patterns detected");
        }

        if (containsSuspiciousPatterns(query)) {
            report.addWarning("Suspicious patterns detected");
        }

        if (hasExcessiveSpecialCharacters(query)) {
            report.addWarning("Excessive special characters detected");
        }

        if (containsEncodingAttacks(query)) {
            report.addError("Encoding attack patterns detected");
        }

        // Module type validation
        if (!validateModuleType(moduleType)) {
            report.addError("Invalid module type format");
        }

        report.setValid(report.getErrors().isEmpty());
        return report;
    }

    /**
     * Security validation report class
     */
    public static class SecurityValidationReport {
        private boolean valid = true;
        private final List<String> errors = new java.util.ArrayList<>();
        private final List<String> warnings = new java.util.ArrayList<>();

        public void addError(String error) {
            errors.add(error);
            valid = false;
        }

        public void addWarning(String warning) {
            warnings.add(warning);
        }

        public boolean isValid() { return valid; }
        public void setValid(boolean valid) { this.valid = valid; }
        public List<String> getErrors() { return errors; }
        public List<String> getWarnings() { return warnings; }
        public boolean hasErrors() { return !errors.isEmpty(); }
        public boolean hasWarnings() { return !warnings.isEmpty(); }
    }
}