package com.tip.service.nls;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;

/**
 * Comprehensive security validator for Natural Language Search
 * Provides multi-layer validation to prevent SQL injection, XSS, and other security threats
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Component
@Slf4j
public class NlsSecurityValidator {

    /**
     * SQL injection patterns to detect and block
     */
    private static final List<Pattern> SQL_INJECTION_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*\\bOR\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bAND\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bUNION\\b.*\\bSELECT\\b.*"),
        Pattern.compile("(?i).*\\bDROP\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bALTER\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bDELETE\\b.*\\bFROM\\b.*"),
        Pattern.compile("(?i).*\\bINSERT\\b.*\\bINTO\\b.*"),
        Pattern.compile("(?i).*\\bUPDATE\\b.*\\bSET\\b.*"),
        Pattern.compile("(?i).*--.*"),
        Pattern.compile("(?i).*\\/\\*.*\\*\\/.*"),
        Pattern.compile("(?i).*\\bEXEC\\b.*"),
        Pattern.compile("(?i).*\\bEXECUTE\\b.*"),
        Pattern.compile("(?i).*\\bSP_\\w+.*"),
        Pattern.compile("(?i).*\\bXP_\\w+.*"),
        Pattern.compile("(?i).*\\b(CHAR|ASCII|SUBSTRING|LENGTH|UPPER|LOWER)\\s*\\(.*")
    );

    /**
     * XSS patterns to detect and block
     */
    private static final List<Pattern> XSS_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*<script.*"),
        Pattern.compile("(?i).*</script>.*"),
        Pattern.compile("(?i).*javascript:.*"),
        Pattern.compile("(?i).*vbscript:.*"),
        Pattern.compile("(?i).*onload\\s*=.*"),
        Pattern.compile("(?i).*onerror\\s*=.*"),
        Pattern.compile("(?i).*onclick\\s*=.*"),
        Pattern.compile("(?i).*onmouseover\\s*=.*")
    );

    /**
     * Characters that should be escaped or removed
     */
    private static final Set<Character> DANGEROUS_CHARACTERS = Set.of(
        '\'', '"', ';', '\\', '/', '<', '>', '&', '%', '$', '@', '!', '#'
    );

    /**
     * Maximum allowed string length for any field value
     */
    private static final int MAX_STRING_LENGTH = 1000;

    /**
     * Maximum allowed numeric value
     */
    private static final long MAX_NUMERIC_VALUE = Long.MAX_VALUE / 2;

    /**
     * Main validation entry point
     * Validates all query parameters using the specified module configuration
     * 
     * @param moduleType module type identifier
     * @param params query parameters to validate
     * @param moduleConfig module configuration for validation rules
     * @throws ModuleConfig.SecurityValidationException if validation fails
     */
    public void validateQueryParams(String moduleType, Map<String, Object> params, ModuleConfig moduleConfig) 
            throws ModuleConfig.SecurityValidationException {
        
        if (params == null || params.isEmpty()) {
            return; // Empty parameters are valid
        }

        log.debug("Starting security validation for module {} with {} parameters", moduleType, params.size());

        // 1. Validate query complexity
        validateQueryComplexity(params, moduleConfig.getMaxQueryComplexity());

        // 2. Validate fields against whitelist
        validateFields(params.keySet(), moduleConfig.getAllowedFields());

        // 3. Validate operators and field combinations
        validateOperators(params, moduleConfig);

        // 4. Sanitize and validate values
        sanitizeAndValidateValues(params, moduleConfig);

        // 5. Apply module-specific business rules
        moduleConfig.validateBusinessRules(params);

        log.debug("Security validation completed successfully for module {}", moduleType);
    }

    /**
     * Validate query complexity to prevent performance issues
     * 
     * @param params query parameters
     * @param maxComplexity maximum allowed conditions
     * @throws ModuleConfig.SecurityValidationException if too complex
     */
    private void validateQueryComplexity(Map<String, Object> params, int maxComplexity) 
            throws ModuleConfig.SecurityValidationException {
        
        int conditionCount = 0;
        
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String key = entry.getKey();
            
            // Skip special boolean parameters
            if (isSpecialParameter(key)) {
                continue;
            }
            
            conditionCount++;
        }
        
        if (conditionCount > maxComplexity) {
            throw new ModuleConfig.SecurityValidationException(
                String.format("Query too complex: %d conditions exceed maximum of %d", 
                            conditionCount, maxComplexity));
        }
    }

    /**
     * Validate that all fields are in the allowed whitelist
     * 
     * @param fields field names to validate
     * @param allowedFields set of allowed field names
     * @throws ModuleConfig.SecurityValidationException if invalid field found
     */
    private void validateFields(Set<String> fields, Set<String> allowedFields) 
            throws ModuleConfig.SecurityValidationException {
        
        for (String field : fields) {
            if (!allowedFields.contains(field) && !isSpecialParameter(field)) {
                log.warn("Unauthorized field access attempt: {}", field);
                throw new ModuleConfig.SecurityValidationException(
                    "Unauthorized field access: " + field);
            }
        }
    }

    /**
     * Validate operators and their usage with specific fields
     * 
     * @param params query parameters
     * @param moduleConfig module configuration
     * @throws ModuleConfig.SecurityValidationException if invalid operator found
     */
    private void validateOperators(Map<String, Object> params, ModuleConfig moduleConfig) 
            throws ModuleConfig.SecurityValidationException {
        
        Set<String> allowedOperators = moduleConfig.getAllowedOperators();
        
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            if (isSpecialParameter(fieldName)) {
                continue;
            }
            
            if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> operatorMap = (Map<String, Object>) value;
                String operator = (String) operatorMap.get("operator");
                
                if (operator != null) {
                    // Validate operator is allowed globally
                    if (!allowedOperators.contains(operator)) {
                        log.warn("Unauthorized operator usage attempt: {}", operator);
                        throw new ModuleConfig.SecurityValidationException(
                            "Unauthorized operator: " + operator);
                    }
                    
                    // Validate operator is allowed for this specific field
                    if (!moduleConfig.isOperatorValidForField(fieldName, operator)) {
                        log.warn("Operator {} not allowed for field {}", operator, fieldName);
                        throw new ModuleConfig.SecurityValidationException(
                            "Operator " + operator + " not allowed for field " + fieldName);
                    }
                }
            }
        }
    }

    /**
     * Sanitize and validate all parameter values
     * 
     * @param params query parameters (modified in place)
     * @param moduleConfig module configuration
     * @throws ModuleConfig.SecurityValidationException if validation fails
     */
    private void sanitizeAndValidateValues(Map<String, Object> params, ModuleConfig moduleConfig) 
            throws ModuleConfig.SecurityValidationException {
        
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            if (value == null) {
                continue;
            }
            
            if (isSpecialParameter(fieldName)) {
                // Validate special boolean parameters
                validateSpecialParameter(fieldName, value);
                continue;
            }
            
            // Process different value types
            Object sanitizedValue;
            if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> operatorMap = (Map<String, Object>) value;
                sanitizedValue = sanitizeOperatorMap(operatorMap, fieldName, moduleConfig);
            } else {
                sanitizedValue = sanitizeSimpleValue(value, fieldName, moduleConfig);
            }
            
            // Update the parameter with sanitized value
            entry.setValue(sanitizedValue);
        }
    }

    /**
     * Sanitize a complex operator map value
     * 
     * @param operatorMap operator map to sanitize
     * @param fieldName field name for context
     * @param moduleConfig module configuration
     * @return sanitized operator map
     * @throws ModuleConfig.SecurityValidationException if validation fails
     */
    private Map<String, Object> sanitizeOperatorMap(Map<String, Object> operatorMap, String fieldName, 
                                                   ModuleConfig moduleConfig) 
            throws ModuleConfig.SecurityValidationException {
        
        Map<String, Object> sanitized = new HashMap<>(operatorMap);
        Object value = sanitized.get("value");
        
        if (value != null) {
            Object sanitizedValue = sanitizeSimpleValue(value, fieldName, moduleConfig);
            sanitized.put("value", sanitizedValue);
        }
        
        return sanitized;
    }

    /**
     * Sanitize a simple value
     * 
     * @param value value to sanitize
     * @param fieldName field name for context
     * @param moduleConfig module configuration
     * @return sanitized value
     * @throws ModuleConfig.SecurityValidationException if validation fails
     */
    private Object sanitizeSimpleValue(Object value, String fieldName, ModuleConfig moduleConfig) 
            throws ModuleConfig.SecurityValidationException {
        
        if (value == null) {
            return null;
        }
        
        // Handle different data types based on field configuration
        String fieldType = moduleConfig.getFieldDataType(fieldName);
        
        try {
            switch (fieldType.toUpperCase()) {
                case "STRING":
                    return sanitizeStringValue(value.toString(), fieldName);
                case "INTEGER":
                    return sanitizeIntegerValue(value, fieldName);
                case "DECIMAL":
                case "DOUBLE":
                    return sanitizeDecimalValue(value, fieldName);
                case "DATE":
                case "DATETIME":
                    return sanitizeDateValue(value, fieldName);
                case "BOOLEAN":
                    return sanitizeBooleanValue(value, fieldName);
                default:
                    // Default to string sanitization
                    return sanitizeStringValue(value.toString(), fieldName);
            }
        } catch (Exception e) {
            throw new ModuleConfig.SecurityValidationException(
                "Invalid value for field " + fieldName + ": " + e.getMessage(), e);
        }
    }

    /**
     * Sanitize string values
     * 
     * @param value string value to sanitize
     * @param fieldName field name for context
     * @return sanitized string
     * @throws ModuleConfig.SecurityValidationException if validation fails
     */
    private String sanitizeStringValue(String value, String fieldName) 
            throws ModuleConfig.SecurityValidationException {
        
        if (value == null) {
            return null;
        }
        
        // Check length
        if (value.length() > MAX_STRING_LENGTH) {
            throw new ModuleConfig.SecurityValidationException(
                "String value too long for field " + fieldName + ": " + value.length() + " > " + MAX_STRING_LENGTH);
        }
        
        // Check for SQL injection patterns
        for (Pattern pattern : SQL_INJECTION_PATTERNS) {
            if (pattern.matcher(value).matches()) {
                log.warn("SQL injection attempt detected in field {}: {}", fieldName, value);
                throw new ModuleConfig.SecurityValidationException(
                    "Potential SQL injection detected in field " + fieldName);
            }
        }
        
        // Check for XSS patterns
        for (Pattern pattern : XSS_PATTERNS) {
            if (pattern.matcher(value).matches()) {
                log.warn("XSS attempt detected in field {}: {}", fieldName, value);
                throw new ModuleConfig.SecurityValidationException(
                    "Potential XSS detected in field " + fieldName);
            }
        }
        
        // Remove or escape dangerous characters
        StringBuilder sanitized = new StringBuilder();
        for (char c : value.toCharArray()) {
            if (DANGEROUS_CHARACTERS.contains(c)) {
                // Log but don't include dangerous characters
                log.debug("Removing dangerous character '{}' from field {}", c, fieldName);
            } else if (Character.isISOControl(c) && c != '\t' && c != '\n' && c != '\r') {
                // Remove control characters except tab, newline, carriage return
                log.debug("Removing control character from field {}", fieldName);
            } else {
                sanitized.append(c);
            }
        }
        
        return sanitized.toString().trim();
    }

    /**
     * Sanitize integer values
     */
    private Integer sanitizeIntegerValue(Object value, String fieldName) 
            throws ModuleConfig.SecurityValidationException {
        
        try {
            long longValue;
            if (value instanceof Number) {
                longValue = ((Number) value).longValue();
            } else {
                longValue = Long.parseLong(value.toString().trim());
            }
            
            if (Math.abs(longValue) > MAX_NUMERIC_VALUE) {
                throw new ModuleConfig.SecurityValidationException(
                    "Numeric value too large for field " + fieldName);
            }
            
            if (longValue > Integer.MAX_VALUE || longValue < Integer.MIN_VALUE) {
                throw new ModuleConfig.SecurityValidationException(
                    "Integer value out of range for field " + fieldName);
            }
            
            return (int) longValue;
        } catch (NumberFormatException e) {
            throw new ModuleConfig.SecurityValidationException(
                "Invalid integer value for field " + fieldName + ": " + value);
        }
    }

    /**
     * Sanitize decimal values
     */
    private Double sanitizeDecimalValue(Object value, String fieldName) 
            throws ModuleConfig.SecurityValidationException {
        
        try {
            double doubleValue;
            if (value instanceof Number) {
                doubleValue = ((Number) value).doubleValue();
            } else {
                doubleValue = Double.parseDouble(value.toString().trim());
            }
            
            if (!Double.isFinite(doubleValue)) {
                throw new ModuleConfig.SecurityValidationException(
                    "Invalid decimal value for field " + fieldName + ": " + value);
            }
            
            return doubleValue;
        } catch (NumberFormatException e) {
            throw new ModuleConfig.SecurityValidationException(
                "Invalid decimal value for field " + fieldName + ": " + value);
        }
    }

    /**
     * Sanitize date values
     */
    private String sanitizeDateValue(Object value, String fieldName) 
            throws ModuleConfig.SecurityValidationException {
        
        String stringValue = value.toString().trim();
        
        // Allow relative date expressions
        if (isValidDateExpression(stringValue)) {
            return stringValue;
        }
        
        // Allow ISO date format
        if (stringValue.matches("^\\d{4}-\\d{2}-\\d{2}$") || 
            stringValue.matches("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}.*$")) {
            return stringValue;
        }
        
        throw new ModuleConfig.SecurityValidationException(
            "Invalid date format for field " + fieldName + ": " + value);
    }

    /**
     * Sanitize boolean values
     */
    private Boolean sanitizeBooleanValue(Object value, String fieldName) 
            throws ModuleConfig.SecurityValidationException {
        
        if (value instanceof Boolean) {
            return (Boolean) value;
        }
        
        String stringValue = value.toString().toLowerCase().trim();
        if ("true".equals(stringValue) || "1".equals(stringValue) || "yes".equals(stringValue)) {
            return true;
        } else if ("false".equals(stringValue) || "0".equals(stringValue) || "no".equals(stringValue)) {
            return false;
        } else {
            throw new ModuleConfig.SecurityValidationException(
                "Invalid boolean value for field " + fieldName + ": " + value);
        }
    }

    /**
     * Check if a parameter is a special system parameter
     */
    private boolean isSpecialParameter(String paramName) {
        return "showLine".equals(paramName) || 
               "showTrace".equals(paramName) || 
               "limitToLevelOne".equals(paramName);
    }

    /**
     * Validate special boolean parameters
     */
    private void validateSpecialParameter(String paramName, Object value) 
            throws ModuleConfig.SecurityValidationException {
        
        try {
            sanitizeBooleanValue(value, paramName);
        } catch (ModuleConfig.SecurityValidationException e) {
            throw new ModuleConfig.SecurityValidationException(
                "Invalid value for special parameter " + paramName + ": " + value);
        }
    }

    /**
     * Check if a string is a valid date expression
     */
    private boolean isValidDateExpression(String dateStr) {
        Set<String> validExpressions = Set.of(
            "TODAY", "YESTERDAY", "TOMORROW",
            "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
            "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
            "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
        );
        
        // Check basic expressions
        if (validExpressions.contains(dateStr.toUpperCase())) {
            return true;
        }
        
        // Check expressions with offsets (e.g., "TODAY+3", "LAST_WEEK-2")
        return dateStr.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$");
    }
}