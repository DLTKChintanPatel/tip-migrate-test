package com.tip.service.nls;

import com.tip.exception.SecurityValidationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Security validator for Natural Language Search query parameters.
 * Provides multi-layer validation including SQL injection prevention,
 * field whitelisting, and audit logging.
 */
@Component
@Slf4j
public class NlsSecurityValidator {
    
    // SQL injection patterns
    private static final List<Pattern> SQL_INJECTION_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*\\bOR\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bAND\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bUNION\\b.*\\bSELECT\\b.*"),
        Pattern.compile("(?i).*\\bDROP\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bALTER\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bDELETE\\b.*\\bFROM\\b.*"),
        Pattern.compile("(?i).*\\bINSERT\\b.*\\bINTO\\b.*"),
        Pattern.compile("(?i).*\\bUPDATE\\b.*\\bSET\\b.*"),
        Pattern.compile("(?i).*\\bEXEC\\b.*"),
        Pattern.compile("(?i).*\\bEXECUTE\\b.*"),
        Pattern.compile("(?i).*--.*"),
        Pattern.compile("(?i).*\\/\\*.*\\*\\/.*"),
        Pattern.compile("(?i).*\\bxp_cmdshell\\b.*"),
        Pattern.compile("(?i).*\\bsp_executesql\\b.*")
    );
    
    // XSS patterns
    private static final List<Pattern> XSS_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*<script.*>.*"),
        Pattern.compile("(?i).*<\\/script>.*"),
        Pattern.compile("(?i).*javascript:.*"),
        Pattern.compile("(?i).*on\\w+\\s*=.*"),
        Pattern.compile("(?i).*<iframe.*>.*"),
        Pattern.compile("(?i).*<object.*>.*"),
        Pattern.compile("(?i).*<embed.*>.*")
    );
    
    // Dangerous characters that should be escaped
    private static final String DANGEROUS_CHARS = ";'\"\\/<>&";
    
    /**
     * Main validation entry point for AI-generated query parameters.
     * 
     * @param moduleType the module type for context
     * @param params the parameters to validate
     * @param allowedFields allowed fields for this module
     * @param allowedOperators allowed operators for this module
     * @throws SecurityValidationException if validation fails
     */
    public void validateQueryParams(String moduleType, Map<String, Object> params, 
                                   Set<String> allowedFields, Set<String> allowedOperators) {
        if (params == null || params.isEmpty()) {
            return; // Nothing to validate
        }
        
        log.debug("Validating query parameters for module: {}", moduleType);
        
        try {
            // 1. Validate fields against whitelist
            validateFields(params.keySet(), allowedFields, moduleType);
            
            // 2. Validate operators
            validateOperators(params, allowedOperators, moduleType);
            
            // 3. Sanitize and validate values
            validateAndSanitizeValues(params, moduleType);
            
            // 4. Audit log the validation success
            auditValidationSuccess(moduleType, params);
            
        } catch (SecurityValidationException e) {
            // Audit log the validation failure
            auditValidationFailure(moduleType, params, e);
            throw e;
        }
    }
    
    /**
     * Validate fields against the allowed whitelist.
     */
    private void validateFields(Set<String> fields, Set<String> allowedFields, String moduleType) {
        for (String field : fields) {
            if (!allowedFields.contains(field)) {
                throw new SecurityValidationException(
                    "Disallowed field in query parameters: " + field,
                    "FIELD_WHITELIST_VIOLATION",
                    field
                );
            }
        }
        log.debug("Field validation passed for module: {}", moduleType);
    }
    
    /**
     * Validate operators in complex conditions.
     */
    private void validateOperators(Map<String, Object> params, Set<String> allowedOperators, String moduleType) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            Object value = entry.getValue();
            if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> conditionMap = (Map<String, Object>) value;
                String operator = (String) conditionMap.get("operator");
                
                if (operator != null && !allowedOperators.contains(operator)) {
                    throw new SecurityValidationException(
                        "Disallowed operator in query parameters: " + operator,
                        "OPERATOR_WHITELIST_VIOLATION",
                        entry.getKey(),
                        operator
                    );
                }
            }
        }
        log.debug("Operator validation passed for module: {}", moduleType);
    }
    
    /**
     * Validate and sanitize all values in the parameters.
     */
    private void validateAndSanitizeValues(Map<String, Object> params, String moduleType) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            Object value = entry.getValue();
            validateValue(entry.getKey(), value, moduleType);
        }
        log.debug("Value validation passed for module: {}", moduleType);
    }
    
    /**
     * Validate a single value recursively.
     */
    private void validateValue(String fieldName, Object value, String moduleType) {
        if (value == null) {
            return;
        }
        
        if (value instanceof String) {
            validateStringValue(fieldName, (String) value);
        } else if (value instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<Object> collection = (Collection<Object>) value;
            for (Object item : collection) {
                validateValue(fieldName, item, moduleType);
            }
        } else if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> map = (Map<String, Object>) value;
            for (Map.Entry<String, Object> mapEntry : map.entrySet()) {
                validateValue(fieldName + "." + mapEntry.getKey(), mapEntry.getValue(), moduleType);
            }
        }
        // Other types (Number, Boolean, etc.) are generally safe
    }
    
    /**
     * Validate a string value for security threats.
     */
    private void validateStringValue(String fieldName, String value) {
        if (value == null || value.isEmpty()) {
            return;
        }
        
        // Check for SQL injection patterns
        for (Pattern pattern : SQL_INJECTION_PATTERNS) {
            if (pattern.matcher(value).matches()) {
                throw new SecurityValidationException(
                    "Potential SQL injection detected in field: " + fieldName,
                    "SQL_INJECTION",
                    fieldName,
                    value
                );
            }
        }
        
        // Check for XSS patterns
        for (Pattern pattern : XSS_PATTERNS) {
            if (pattern.matcher(value).matches()) {
                throw new SecurityValidationException(
                    "Potential XSS detected in field: " + fieldName,
                    "XSS_INJECTION",
                    fieldName,
                    value
                );
            }
        }
        
        // Check for dangerous characters (warning level)
        if (containsDangerousChars(value)) {
            log.warn("Potentially dangerous characters detected in field {}: {}", fieldName, value);
        }
        
        // Check for excessively long values
        if (value.length() > 1000) {
            throw new SecurityValidationException(
                "Value too long in field: " + fieldName,
                "VALUE_LENGTH_VIOLATION",
                fieldName,
                value.length()
            );
        }
    }
    
    /**
     * Check if a string contains dangerous characters.
     */
    private boolean containsDangerousChars(String value) {
        for (char c : DANGEROUS_CHARS.toCharArray()) {
            if (value.indexOf(c) >= 0) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Sanitize a string value by removing dangerous characters.
     */
    public String sanitizeStringValue(String value) {
        if (value == null) {
            return null;
        }
        
        // Remove dangerous characters
        StringBuilder sanitized = new StringBuilder();
        for (char c : value.toCharArray()) {
            if (DANGEROUS_CHARS.indexOf(c) < 0) {
                sanitized.append(c);
            }
        }
        
        return sanitized.toString().trim();
    }
    
    /**
     * Audit log validation success.
     */
    private void auditValidationSuccess(String moduleType, Map<String, Object> params) {
        log.info("Security validation successful - Module: {}, Fields: {}", 
                moduleType, params.keySet());
    }
    
    /**
     * Audit log validation failure.
     */
    private void auditValidationFailure(String moduleType, Map<String, Object> params, 
                                       SecurityValidationException exception) {
        log.error("Security validation failed - Module: {}, Violation: {}, Field: {}, Value: {}", 
                 moduleType, 
                 exception.getViolationType(),
                 exception.getFieldName(),
                 exception.getRejectedValue(),
                 exception);
        
        // In production, this should also trigger security alerts
        if (exception.isHighSeverity()) {
            log.error("HIGH SEVERITY SECURITY VIOLATION DETECTED - Module: {}, Type: {}", 
                     moduleType, exception.getViolationType());
        }
    }
    
    /**
     * Validate business rules (can be overridden by modules).
     */
    public void validateBusinessRules(String moduleType, Map<String, Object> params) {
        // Base implementation - modules can add specific rules
        log.debug("Business rule validation completed for module: {}", moduleType);
    }
}