package com.tip.service.nls;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;

/**
 * Security Validator for Natural Language Search
 * 
 * Provides comprehensive security validation for AI-generated query parameters
 * to prevent SQL injection, unauthorized field access, and other security issues.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Component
@Slf4j
public class NlsSecurityValidator {
    
    // SQL injection patterns to detect and block
    private static final Pattern[] SQL_INJECTION_PATTERNS = {
        Pattern.compile("(?i)\\b(drop|delete|insert|update|create|alter|truncate)\\s+", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)\\b(union|select)\\s+", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)--[\\s\\S]*", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)/\\*[\\s\\S]*?\\*/", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)\\bexec\\s*\\(", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)\\beval\\s*\\(", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)\\bsystem\\s*\\(", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)\\bcmd\\.exe", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)<script[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)javascript:", Pattern.CASE_INSENSITIVE)
    };
    
    // XSS patterns to detect and block
    private static final Pattern[] XSS_PATTERNS = {
        Pattern.compile("(?i)<script[^>]*>.*?</script>", Pattern.CASE_INSENSITIVE | Pattern.DOTALL),
        Pattern.compile("(?i)<iframe[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)<object[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)<embed[^>]*>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)on\\w+\\s*=", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)javascript:", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(?i)vbscript:", Pattern.CASE_INSENSITIVE)
    };
    
    // Known dangerous keywords that should never appear in field values
    private static final Set<String> DANGEROUS_KEYWORDS = Set.of(
        "exec", "eval", "system", "cmd", "powershell", "bash", "sh",
        "drop", "delete", "truncate", "create", "alter", "grant", "revoke",
        "script", "javascript", "vbscript", "onload", "onerror", "onclick"
    );
    
    // Maximum lengths for different types of values
    private static final int MAX_STRING_LENGTH = 1000;
    private static final int MAX_ARRAY_SIZE = 100;
    private static final int MAX_OPERATOR_LENGTH = 20;
    private static final int MAX_FIELD_NAME_LENGTH = 50;
    
    private final Map<String, ModuleConfig> moduleConfigs;
    
    @Autowired
    public NlsSecurityValidator(List<ModuleConfig> moduleConfigList) {
        this.moduleConfigs = moduleConfigList.stream()
                .filter(ModuleConfig::isEnabled)
                .collect(java.util.stream.Collectors.toMap(
                    ModuleConfig::getModuleType,
                    java.util.function.Function.identity()
                ));
        
        log.info("NlsSecurityValidator initialized for modules: {}", moduleConfigs.keySet());
    }
    
    /**
     * Validate query parameters for a specific module
     * 
     * @param moduleType the module type (e.g., "NC", "IP", "DM")
     * @param params the query parameters to validate
     * @throws IllegalArgumentException if validation fails
     */
    public void validateQueryParams(String moduleType, Map<String, Object> params) {
        if (params == null || params.isEmpty()) {
            log.debug("No parameters to validate for module: {}", moduleType);
            return;
        }
        
        log.debug("Validating query parameters for module: {}, paramCount: {}", 
                moduleType, params.size());
        
        ModuleConfig moduleConfig = moduleConfigs.get(moduleType);
        if (moduleConfig == null) {
            throw new IllegalArgumentException("Unsupported module type: " + moduleType);
        }
        
        try {
            // 1. Validate field names
            validateFields(params.keySet(), moduleConfig.getAllowedFields());
            
            // 2. Validate operators and values
            validateOperatorsAndValues(params, moduleConfig.getAllowedOperators());
            
            // 3. Sanitize all values
            sanitizeValues(params);
            
            // 4. Check for suspicious patterns
            detectSuspiciousPatterns(params);
            
            // 5. Validate data types and ranges
            validateDataTypesAndRanges(params);
            
            // 6. Module-specific validation
            moduleConfig.validateBusinessRules(params);
            
            log.debug("Security validation passed for module: {}", moduleType);
            
        } catch (Exception e) {
            log.warn("Security validation failed for module: {}, error: {}", moduleType, e.getMessage());
            throw new IllegalArgumentException("Security validation failed: " + e.getMessage(), e);
        }
    }
    
    /**
     * Validate that all field names are allowed for the module
     */
    private void validateFields(Set<String> fieldNames, Set<String> allowedFields) {
        for (String fieldName : fieldNames) {
            if (fieldName == null || fieldName.trim().isEmpty()) {
                throw new IllegalArgumentException("Field name cannot be empty");
            }
            
            if (fieldName.length() > MAX_FIELD_NAME_LENGTH) {
                throw new IllegalArgumentException("Field name too long: " + fieldName);
            }
            
            if (!allowedFields.contains(fieldName)) {
                log.warn("Unauthorized field access attempt: {}", fieldName);
                throw new IllegalArgumentException("Field not allowed: " + fieldName);
            }
            
            // Check for suspicious field name patterns
            if (containsDangerousKeywords(fieldName)) {
                throw new IllegalArgumentException("Field name contains dangerous keywords: " + fieldName);
            }
        }
    }
    
    /**
     * Validate operators and values in the parameters
     */
    private void validateOperatorsAndValues(Map<String, Object> params, Set<String> allowedOperators) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object fieldValue = entry.getValue();
            
            if (fieldValue == null) {
                continue; // Null values are generally OK
            }
            
            // Handle complex condition objects
            if (fieldValue instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> conditionMap = (Map<String, Object>) fieldValue;
                validateConditionMap(fieldName, conditionMap, allowedOperators);
            } else {
                // Simple value - validate directly
                validateSimpleValue(fieldName, fieldValue);
            }
        }
    }
    
    /**
     * Validate a condition map (e.g., {"operator": ">=", "value": "TODAY"})
     */
    private void validateConditionMap(String fieldName, Map<String, Object> conditionMap, Set<String> allowedOperators) {
        Object operator = conditionMap.get("operator");
        Object value = conditionMap.get("value");
        
        // Validate operator
        if (operator != null) {
            if (!(operator instanceof String)) {
                throw new IllegalArgumentException("Operator must be a string for field: " + fieldName);
            }
            
            String operatorStr = (String) operator;
            if (operatorStr.length() > MAX_OPERATOR_LENGTH) {
                throw new IllegalArgumentException("Operator too long for field: " + fieldName);
            }
            
            if (!allowedOperators.contains(operatorStr)) {
                log.warn("Unauthorized operator access attempt: {} for field: {}", operatorStr, fieldName);
                throw new IllegalArgumentException("Operator not allowed: " + operatorStr + " for field: " + fieldName);
            }
        }
        
        // Validate value
        if (value != null) {
            validateSimpleValue(fieldName, value);
        }
        
        // Check for unexpected keys in condition map
        for (String key : conditionMap.keySet()) {
            if (!key.equals("operator") && !key.equals("value")) {
                throw new IllegalArgumentException("Unexpected key in condition: " + key + " for field: " + fieldName);
            }
        }
    }
    
    /**
     * Validate a simple value (string, number, boolean, etc.)
     */
    private void validateSimpleValue(String fieldName, Object value) {
        if (value instanceof String) {
            String stringValue = (String) value;
            
            if (stringValue.length() > MAX_STRING_LENGTH) {
                throw new IllegalArgumentException("String value too long for field: " + fieldName);
            }
            
            // Check for SQL injection patterns
            for (Pattern pattern : SQL_INJECTION_PATTERNS) {
                if (pattern.matcher(stringValue).find()) {
                    log.warn("SQL injection attempt detected in field: {}, value: {}", fieldName, stringValue);
                    throw new IllegalArgumentException("Suspicious content detected in field: " + fieldName);
                }
            }
            
            // Check for XSS patterns
            for (Pattern pattern : XSS_PATTERNS) {
                if (pattern.matcher(stringValue).find()) {
                    log.warn("XSS attempt detected in field: {}, value: {}", fieldName, stringValue);
                    throw new IllegalArgumentException("Suspicious script content detected in field: " + fieldName);
                }
            }
            
        } else if (value instanceof Collection) {
            Collection<?> collection = (Collection<?>) value;
            
            if (collection.size() > MAX_ARRAY_SIZE) {
                throw new IllegalArgumentException("Array too large for field: " + fieldName);
            }
            
            // Validate each element in the collection
            for (Object element : collection) {
                validateSimpleValue(fieldName, element);
            }
            
        } else if (value instanceof Number) {
            Number numberValue = (Number) value;
            
            // Check for reasonable number ranges
            if (numberValue instanceof Integer || numberValue instanceof Long) {
                long longValue = numberValue.longValue();
                if (longValue < -1000000000L || longValue > 1000000000L) {
                    throw new IllegalArgumentException("Number value out of range for field: " + fieldName);
                }
            } else if (numberValue instanceof Float || numberValue instanceof Double) {
                double doubleValue = numberValue.doubleValue();
                if (Double.isInfinite(doubleValue) || Double.isNaN(doubleValue)) {
                    throw new IllegalArgumentException("Invalid number value for field: " + fieldName);
                }
            }
            
        } else if (value instanceof Boolean) {
            // Boolean values are generally safe
            
        } else {
            // Unknown type - be cautious
            throw new IllegalArgumentException("Unsupported value type for field: " + fieldName + 
                    ", type: " + value.getClass().getSimpleName());
        }
    }
    
    /**
     * Sanitize all string values in the parameters
     */
    private void sanitizeValues(Map<String, Object> params) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            Object value = entry.getValue();
            Object sanitized = sanitizeValue(value);
            if (sanitized != value) {
                entry.setValue(sanitized);
                log.debug("Sanitized value for field: {}", entry.getKey());
            }
        }
    }
    
    /**
     * Sanitize a single value recursively
     */
    private Object sanitizeValue(Object value) {
        if (value instanceof String) {
            String stringValue = (String) value;
            
            // Remove null bytes
            stringValue = stringValue.replace("\0", "");
            
            // Remove control characters except whitespace
            stringValue = stringValue.replaceAll("[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F]", "");
            
            // Trim whitespace
            stringValue = stringValue.trim();
            
            return stringValue;
            
        } else if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> mapValue = (Map<String, Object>) value;
            Map<String, Object> sanitizedMap = new HashMap<>();
            
            for (Map.Entry<String, Object> entry : mapValue.entrySet()) {
                sanitizedMap.put(entry.getKey(), sanitizeValue(entry.getValue()));
            }
            
            return sanitizedMap;
            
        } else if (value instanceof Collection) {
            Collection<?> collectionValue = (Collection<?>) value;
            List<Object> sanitizedList = new ArrayList<>();
            
            for (Object element : collectionValue) {
                sanitizedList.add(sanitizeValue(element));
            }
            
            return sanitizedList;
        }
        
        return value; // Return as-is for other types
    }
    
    /**
     * Detect suspicious patterns in the parameters
     */
    private void detectSuspiciousPatterns(Map<String, Object> params) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            if (containsSuspiciousContent(value)) {
                log.warn("Suspicious content detected in field: {}", fieldName);
                throw new IllegalArgumentException("Suspicious content detected in field: " + fieldName);
            }
        }
    }
    
    /**
     * Check if a value contains suspicious content
     */
    private boolean containsSuspiciousContent(Object value) {
        if (value instanceof String) {
            String stringValue = ((String) value).toLowerCase();
            
            // Check for dangerous keywords
            for (String keyword : DANGEROUS_KEYWORDS) {
                if (stringValue.contains(keyword)) {
                    return true;
                }
            }
            
            // Check for excessive special characters
            long specialCharCount = stringValue.chars()
                    .filter(ch -> !Character.isLetterOrDigit(ch) && !Character.isWhitespace(ch))
                    .count();
            
            if (specialCharCount > stringValue.length() * 0.5) { // More than 50% special characters
                return true;
            }
            
        } else if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> mapValue = (Map<String, Object>) value;
            for (Object subValue : mapValue.values()) {
                if (containsSuspiciousContent(subValue)) {
                    return true;
                }
            }
            
        } else if (value instanceof Collection) {
            Collection<?> collectionValue = (Collection<?>) value;
            for (Object element : collectionValue) {
                if (containsSuspiciousContent(element)) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    /**
     * Check if a string contains dangerous keywords
     */
    private boolean containsDangerousKeywords(String value) {
        String lowerValue = value.toLowerCase();
        return DANGEROUS_KEYWORDS.stream().anyMatch(lowerValue::contains);
    }
    
    /**
     * Validate data types and ranges
     */
    private void validateDataTypesAndRanges(Map<String, Object> params) {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            // Field-specific validation based on common patterns
            if (fieldName.toLowerCase().contains("date")) {
                validateDateField(fieldName, value);
            } else if (fieldName.toLowerCase().contains("status")) {
                validateStatusField(fieldName, value);
            } else if (fieldName.toLowerCase().contains("id")) {
                validateIdField(fieldName, value);
            }
        }
    }
    
    /**
     * Validate date field values
     */
    private void validateDateField(String fieldName, Object value) {
        if (value instanceof String) {
            String dateValue = (String) value;
            
            // Allow relative date expressions
            Set<String> allowedDateExpressions = Set.of(
                "TODAY", "YESTERDAY", "TOMORROW",
                "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
                "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
                "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
            );
            
            // Check for relative expressions with offsets (e.g., "TODAY+3")
            if (!allowedDateExpressions.contains(dateValue.toUpperCase()) &&
                !dateValue.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$") &&
                !dateValue.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
                
                throw new IllegalArgumentException("Invalid date format for field: " + fieldName);
            }
        }
    }
    
    /**
     * Validate status field values
     */
    private void validateStatusField(String fieldName, Object value) {
        if (value instanceof String) {
            String statusValue = (String) value;
            
            // Basic status validation - only allow alphanumeric and common status characters
            if (!statusValue.matches("^[A-Za-z0-9_-]+$")) {
                throw new IllegalArgumentException("Invalid status format for field: " + fieldName);
            }
            
            if (statusValue.length() > 20) {
                throw new IllegalArgumentException("Status value too long for field: " + fieldName);
            }
        }
    }
    
    /**
     * Validate ID field values
     */
    private void validateIdField(String fieldName, Object value) {
        if (value instanceof String) {
            String idValue = (String) value;
            
            // Allow alphanumeric IDs with common separators
            if (!idValue.matches("^[A-Za-z0-9._-]+$")) {
                throw new IllegalArgumentException("Invalid ID format for field: " + fieldName);
            }
            
            if (idValue.length() > 100) {
                throw new IllegalArgumentException("ID value too long for field: " + fieldName);
            }
        } else if (value instanceof Number) {
            Number idValue = (Number) value;
            
            // Reasonable range for numeric IDs
            if (idValue.longValue() < 0 || idValue.longValue() > Long.MAX_VALUE / 2) {
                throw new IllegalArgumentException("ID value out of range for field: " + fieldName);
            }
        }
    }
}