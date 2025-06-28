package com.tip.service.nls;

<<<<<<< HEAD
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
=======
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

/**
 * Comprehensive security validation service for AI-generated query parameters.
 * Implements multi-layer validation to prevent SQL injection, prompt injection,
 * and other security vulnerabilities while maintaining functionality.
 */
@Component
public class NlsSecurityValidator {
    
    private static final Logger log = LoggerFactory.getLogger(NlsSecurityValidator.class);
    private static final Logger securityAuditLog = LoggerFactory.getLogger("security.audit");
    
    // SQL injection detection patterns
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    private static final List<Pattern> SQL_INJECTION_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*\\bOR\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bAND\\b.*\\b=\\b.*"),
        Pattern.compile("(?i).*\\bUNION\\b.*\\bSELECT\\b.*"),
        Pattern.compile("(?i).*\\bDROP\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bALTER\\b.*\\bTABLE\\b.*"),
        Pattern.compile("(?i).*\\bDELETE\\b.*\\bFROM\\b.*"),
        Pattern.compile("(?i).*\\bINSERT\\b.*\\bINTO\\b.*"),
        Pattern.compile("(?i).*\\bUPDATE\\b.*\\bSET\\b.*"),
<<<<<<< HEAD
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
=======
        Pattern.compile("(?i).*\\bTRUNCATE\\b.*"),
        Pattern.compile("(?i).*--.*"),
        Pattern.compile("(?i).*\\/\\*.*\\*\\/.*"),
        Pattern.compile("(?i).*\\bEXEC\\b.*"),
        Pattern.compile("(?i).*\\bEXECUTE\\b.*"),
        Pattern.compile("(?i).*\\bSP_\\w+.*"),
        Pattern.compile("(?i).*\\bXP_\\w+.*"),
        Pattern.compile("(?i).*\\bCAST\\b.*"),
        Pattern.compile("(?i).*\\bCONVERT\\b.*"),
        Pattern.compile("(?i).*\\bCONCAT\\b.*"),
        Pattern.compile("(?i).*\\bSUBSTRING\\b.*"),
        Pattern.compile("(?i).*\\bCOALESCE\\b.*"),
        Pattern.compile(".*[';\"\\\\].*"),
        Pattern.compile("(?i).*\\b1\\s*=\\s*1\\b.*"),
        Pattern.compile("(?i).*\\b0\\s*=\\s*0\\b.*"),
        Pattern.compile("(?i).*\\b1\\s*<>\\s*2\\b.*"),
        Pattern.compile("(?i).*\\b'\\s*=\\s*'.*"),
        Pattern.compile("(?i).*\\b\"\\s*=\\s*\".*")
    );
    
    // XSS and script injection patterns
    private static final List<Pattern> XSS_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*<script.*>.*"),
        Pattern.compile("(?i).*</script>.*"),
        Pattern.compile("(?i).*javascript:.*"),
        Pattern.compile("(?i).*vbscript:.*"),
        Pattern.compile("(?i).*onload.*=.*"),
        Pattern.compile("(?i).*onerror.*=.*"),
        Pattern.compile("(?i).*onclick.*=.*"),
        Pattern.compile("(?i).*onmouseover.*=.*"),
        Pattern.compile("(?i).*alert\\s*\\(.*"),
        Pattern.compile("(?i).*document\\..*"),
        Pattern.compile("(?i).*window\\..*"),
        Pattern.compile("(?i).*eval\\s*\\(.*"),
        Pattern.compile("(?i).*innerHTML.*"),
        Pattern.compile("(?i).*outerHTML.*")
    );
    
    // Prompt injection patterns
    private static final List<Pattern> PROMPT_INJECTION_PATTERNS = Arrays.asList(
        Pattern.compile("(?i).*ignore.*previous.*instructions.*"),
        Pattern.compile("(?i).*disregard.*system.*prompt.*"),
        Pattern.compile("(?i).*new.*system.*prompt.*"),
        Pattern.compile("(?i).*override.*instructions.*"),
        Pattern.compile("(?i).*forget.*context.*"),
        Pattern.compile("(?i).*act.*as.*"),
        Pattern.compile("(?i).*pretend.*to.*be.*"),
        Pattern.compile("(?i).*role.*play.*"),
        Pattern.compile("(?i).*simulate.*"),
        Pattern.compile("(?i).*jailbreak.*"),
        Pattern.compile("(?i).*developer.*mode.*"),
        Pattern.compile("(?i).*admin.*mode.*"),
        Pattern.compile("(?i).*bypass.*safety.*"),
        Pattern.compile("(?i).*override.*safety.*"),
        Pattern.compile("(?i).*\\[\\s*system\\s*\\].*"),
        Pattern.compile("(?i).*\\[\\s*user\\s*\\].*"),
        Pattern.compile("(?i).*\\[\\s*assistant\\s*\\].*")
    );
    
    // Rate limiting tracking
    private final Map<String, List<Long>> userRequestHistory = new HashMap<>();
    private final long RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
    private final int MAX_REQUESTS_PER_WINDOW = 20;
    
    /**
     * Main validation entry point for query parameters
     */
    public void validateQueryParams(String moduleType, Map<String, Object> params) 
            throws SecurityValidationException {
        
        long startTime = System.currentTimeMillis();
        
        try {
            log.debug("Starting security validation for module: {}, params: {}", moduleType, params.keySet());
            
            // 1. Validate overall structure
            validateStructure(params);
            
            // 2. Validate fields against whitelist
            validateFields(params, getModuleAllowedFields(moduleType));
            
            // 3. Validate operators
            validateOperators(params, getModuleAllowedOperators(moduleType));
            
            // 4. Sanitize and validate values
            validateAndSanitizeValues(params);
            
            // 5. Validate business rules
            validateBusinessRules(moduleType, params);
            
            // 6. Check for suspicious patterns
            validateForSuspiciousPatterns(params);
            
            long duration = System.currentTimeMillis() - startTime;
            log.debug("Security validation completed successfully in {}ms", duration);
            
            // Audit successful validation
            auditSecurityEvent("VALIDATION_SUCCESS", moduleType, params, null, duration);
            
        } catch (SecurityValidationException e) {
            long duration = System.currentTimeMillis() - startTime;
            log.warn("Security validation failed: {}", e.getMessage());
            
            // Audit failed validation
            auditSecurityEvent("VALIDATION_FAILED", moduleType, params, e.getMessage(), duration);
            
            throw e;
        } catch (Exception e) {
            long duration = System.currentTimeMillis() - startTime;
            log.error("Unexpected error during security validation", e);
            
            // Audit system error
            auditSecurityEvent("VALIDATION_ERROR", moduleType, params, e.getMessage(), duration);
            
            throw new SecurityValidationException("Security validation failed due to system error", e);
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
        }
    }
    
    /**
<<<<<<< HEAD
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
=======
     * Validate user rate limiting
     */
    public void validateRateLimit(String userId) throws SecurityValidationException {
        synchronized (userRequestHistory) {
            long currentTime = System.currentTimeMillis();
            List<Long> userRequests = userRequestHistory.computeIfAbsent(userId, k -> new ArrayList<>());
            
            // Remove old requests outside the window
            userRequests.removeIf(timestamp -> currentTime - timestamp > RATE_LIMIT_WINDOW_MS);
            
            // Check if user exceeds rate limit
            if (userRequests.size() >= MAX_REQUESTS_PER_WINDOW) {
                auditSecurityEvent("RATE_LIMIT_EXCEEDED", userId, null, 
                    "User exceeded " + MAX_REQUESTS_PER_WINDOW + " requests per minute", 0);
                throw new SecurityValidationException("Too many requests. Please wait before trying again.");
            }
            
            // Add current request
            userRequests.add(currentTime);
        }
    }
    
    /**
     * Validate overall parameter structure
     */
    private void validateStructure(Map<String, Object> params) throws SecurityValidationException {
        if (params == null) {
            throw new SecurityValidationException("Query parameters cannot be null");
        }
        
        if (params.isEmpty()) {
            throw new SecurityValidationException("Query parameters cannot be empty");
        }
        
        if (params.size() > 50) {
            throw new SecurityValidationException("Too many query parameters (maximum 50 allowed)");
        }
        
        // Check for null keys or values
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            if (entry.getKey() == null || entry.getKey().trim().isEmpty()) {
                throw new SecurityValidationException("Parameter key cannot be null or empty");
            }
            
            if (entry.getKey().length() > 100) {
                throw new SecurityValidationException("Parameter key too long: " + entry.getKey());
            }
        }
    }
    
    /**
     * Validate fields against module-specific whitelist
     */
    private void validateFields(Map<String, Object> params, Set<String> allowedFields) 
            throws SecurityValidationException {
        
        for (String fieldName : params.keySet()) {
            if (!allowedFields.contains(fieldName)) {
                throw new SecurityValidationException("Disallowed field in query: " + fieldName);
            }
        }
    }
    
    /**
     * Validate operators in complex field values
     */
    private void validateOperators(Map<String, Object> params, Set<String> allowedOperators) 
            throws SecurityValidationException {
        
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            Object value = entry.getValue();
            
            if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> valueMap = (Map<String, Object>) value;
                
                if (valueMap.containsKey("operator")) {
                    String operator = (String) valueMap.get("operator");
                    if (operator != null && !allowedOperators.contains(operator.toUpperCase())) {
                        throw new SecurityValidationException("Disallowed operator in field " + 
                            entry.getKey() + ": " + operator);
                    }
                }
            }
        }
    }
    
    /**
     * Validate and sanitize all parameter values
     */
    private void validateAndSanitizeValues(Map<String, Object> params) throws SecurityValidationException {
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            Object sanitizedValue = sanitizeValue(fieldName, value);
            entry.setValue(sanitizedValue);
        }
    }
    
    /**
     * Sanitize individual values based on type and content
     */
    private Object sanitizeValue(String fieldName, Object value) throws SecurityValidationException {
        if (value == null) {
            return null;
        }
        
        if (value instanceof String) {
            return sanitizeStringValue(fieldName, (String) value);
        } else if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> valueMap = (Map<String, Object>) value;
            Map<String, Object> sanitizedMap = new HashMap<>();
            
            for (Map.Entry<String, Object> mapEntry : valueMap.entrySet()) {
                sanitizedMap.put(mapEntry.getKey(), sanitizeValue(fieldName, mapEntry.getValue()));
            }
            return sanitizedMap;
        } else if (value instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<Object> collection = (Collection<Object>) value;
            return collection.stream()
                .map(item -> sanitizeValue(fieldName, item))
                .collect(Collectors.toList());
        } else if (value instanceof Boolean || value instanceof Number) {
            return value; // Numbers and booleans are safe
        } else {
            // Convert other types to strings and sanitize
            return sanitizeStringValue(fieldName, value.toString());
        }
    }
    
    /**
     * Sanitize string values for security threats
     */
    private String sanitizeStringValue(String fieldName, String value) throws SecurityValidationException {
        if (value == null || value.trim().isEmpty()) {
            return value;
        }
        
        // Check length limits
        if (value.length() > 1000) {
            throw new SecurityValidationException("Value too long for field " + fieldName + 
                " (maximum 1000 characters)");
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
        }
        
        // Check for SQL injection patterns
        for (Pattern pattern : SQL_INJECTION_PATTERNS) {
            if (pattern.matcher(value).matches()) {
<<<<<<< HEAD
                throw new SecurityValidationException(
                    "Potential SQL injection detected in field: " + fieldName,
                    "SQL_INJECTION",
                    fieldName,
                    value
                );
=======
                throw new SecurityValidationException("Potential SQL injection detected in field " + 
                    fieldName + ": " + value);
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
            }
        }
        
        // Check for XSS patterns
        for (Pattern pattern : XSS_PATTERNS) {
            if (pattern.matcher(value).matches()) {
<<<<<<< HEAD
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
=======
                throw new SecurityValidationException("Potential XSS attack detected in field " + 
                    fieldName + ": " + value);
            }
        }
        
        // Check for prompt injection patterns
        for (Pattern pattern : PROMPT_INJECTION_PATTERNS) {
            if (pattern.matcher(value).matches()) {
                throw new SecurityValidationException("Potential prompt injection detected in field " + 
                    fieldName + ": " + value);
            }
        }
        
        // Remove potentially dangerous characters but preserve functionality
        String sanitized = value
            .replaceAll("[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F]", "") // Control characters
            .replaceAll("\\s+", " ") // Normalize whitespace
            .trim();
        
        return sanitized;
    }
    
    /**
     * Validate module-specific business rules
     */
    private void validateBusinessRules(String moduleType, Map<String, Object> params) 
            throws SecurityValidationException {
        
        switch (moduleType.toUpperCase()) {
            case "NC":
                validateNcBusinessRules(params);
                break;
            case "IP":
                validateIpBusinessRules(params);
                break;
            case "DM":
                validateDmBusinessRules(params);
                break;
            default:
                // Generic validation for other modules
                validateGenericBusinessRules(params);
        }
    }
    
    /**
     * NC module specific business rules
     */
    private void validateNcBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // Validate NC status values
        if (params.containsKey("ncStatus")) {
            validateNcStatus(params.get("ncStatus"));
        }
        
        // Validate priority values
        if (params.containsKey("ncPriority")) {
            validateNcPriority(params.get("ncPriority"));
        }
        
        // Validate date fields
        validateDateFields(params, Arrays.asList("nc_date_creat", "nc_date_cls", "dueDate", "nextEscDate"));
        
        // Validate numeric fields
        validateNumericFields(params, Arrays.asList("ncQtyNc", "ncLotQty"));
        
        // Validate boolean fields
        validateBooleanFields(params, Arrays.asList("showLine", "showTrace", "limitToLevelOne", 
            "physicalAccountability"));
    }
    
    /**
     * IP module specific business rules
     */
    private void validateIpBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // Add IP-specific validation rules here
        validateDateFields(params, Arrays.asList("inspection_date", "due_date"));
        validateBooleanFields(params, Arrays.asList("failed", "passed", "pending"));
    }
    
    /**
     * DM module specific business rules
     */
    private void validateDmBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // Add DM-specific validation rules here
        validateDateFields(params, Arrays.asList("created_date", "modified_date", "approval_date"));
        validateBooleanFields(params, Arrays.asList("approved", "released", "obsolete"));
    }
    
    /**
     * Generic business rules for all modules
     */
    private void validateGenericBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // Validate any date fields that follow common naming patterns
        for (String key : params.keySet()) {
            if (key.toLowerCase().contains("date") || key.toLowerCase().endsWith("_dt")) {
                validateDateField(key, params.get(key));
            }
            
            if (key.toLowerCase().contains("qty") || key.toLowerCase().contains("count") || 
                key.toLowerCase().contains("amount")) {
                validateNumericField(key, params.get(key));
            }
        }
    }
    
    /**
     * Check for suspicious patterns that might indicate attack attempts
     */
    private void validateForSuspiciousPatterns(Map<String, Object> params) throws SecurityValidationException {
        // Check for excessive complexity
        int totalComplexity = calculateParameterComplexity(params);
        if (totalComplexity > 100) {
            throw new SecurityValidationException("Query too complex (complexity score: " + totalComplexity + ")");
        }
        
        // Check for unusual field combinations
        validateFieldCombinations(params);
        
        // Check for potential data exfiltration attempts
        validateForDataExfiltration(params);
    }
    
    /**
     * Calculate complexity score for parameters
     */
    private int calculateParameterComplexity(Map<String, Object> params) {
        int complexity = 0;
        
        for (Map.Entry<String, Object> entry : params.entrySet()) {
            Object value = entry.getValue();
            
            if (value instanceof String) {
                String strValue = (String) value;
                complexity += strValue.length() / 10; // 1 point per 10 characters
                
                // Extra complexity for special characters
                if (strValue.matches(".*[%*?\\[\\]{}()^$].*")) {
                    complexity += 5;
                }
            } else if (value instanceof Map) {
                complexity += 10; // Complex operators add significant complexity
            } else if (value instanceof Collection) {
                Collection<?> collection = (Collection<?>) value;
                complexity += collection.size() * 2; // Multiple values increase complexity
            }
        }
        
        return complexity;
    }
    
    /**
     * Validate field combinations for suspicious patterns
     */
    private void validateFieldCombinations(Map<String, Object> params) throws SecurityValidationException {
        Set<String> fieldNames = params.keySet();
        
        // Check for attempts to query sensitive combinations
        if (fieldNames.contains("password") || fieldNames.contains("token") || 
            fieldNames.contains("secret") || fieldNames.contains("key")) {
            throw new SecurityValidationException("Attempt to query sensitive fields detected");
        }
        
        // Check for attempts to use system fields
        if (fieldNames.stream().anyMatch(field -> field.startsWith("sys_") || field.startsWith("internal_"))) {
            throw new SecurityValidationException("Attempt to access system fields detected");
        }
    }
    
    /**
     * Check for potential data exfiltration attempts
     */
    private void validateForDataExfiltration(Map<String, Object> params) throws SecurityValidationException {
        // Check for attempts to retrieve large amounts of data
        boolean hasWildcards = params.values().stream()
            .anyMatch(value -> value instanceof String && 
                (((String) value).contains("%") || ((String) value).contains("*")));
        
        if (hasWildcards && params.size() == 1) {
            // Single wildcard query might be an attempt to extract all data
            log.warn("Potential data exfiltration attempt detected: wildcard query with minimal filters");
            // Don't block, but log for monitoring
        }
        
        // Check for attempts to query all records
        boolean hasVeryBroadCriteria = params.values().stream()
            .anyMatch(value -> value instanceof String && 
                (((String) value).equals("*") || ((String) value).equals("%")));
        
        if (hasVeryBroadCriteria) {
            throw new SecurityValidationException("Overly broad query criteria detected");
        }
    }
    
    /**
     * Validate NC status values
     */
    private void validateNcStatus(Object statusValue) throws SecurityValidationException {
        Set<String> validStatuses = Set.of("NEW", "WCL", "CLS", "INP", "APR", "REJ", "PEN", "HLD");
        validateEnumValue("ncStatus", statusValue, validStatuses);
    }
    
    /**
     * Validate NC priority values
     */
    private void validateNcPriority(Object priorityValue) throws SecurityValidationException {
        Set<String> validPriorities = Set.of("HIGH", "MEDIUM", "LOW", "CRITICAL", "URGENT");
        validateEnumValue("ncPriority", priorityValue, validPriorities);
    }
    
    /**
     * Validate enum values (status, priority, etc.)
     */
    private void validateEnumValue(String fieldName, Object value, Set<String> validValues) 
            throws SecurityValidationException {
        
        if (value instanceof String) {
            String strValue = ((String) value).toUpperCase();
            if (!validValues.contains(strValue)) {
                throw new SecurityValidationException("Invalid value for " + fieldName + ": " + value + 
                    ". Valid values: " + validValues);
            }
        } else if (value instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<String> collection = (Collection<String>) value;
            for (String item : collection) {
                if (item != null && !validValues.contains(item.toUpperCase())) {
                    throw new SecurityValidationException("Invalid value for " + fieldName + ": " + item + 
                        ". Valid values: " + validValues);
                }
            }
        } else if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> valueMap = (Map<String, Object>) value;
            Object innerValue = valueMap.get("value");
            if (innerValue != null) {
                validateEnumValue(fieldName, innerValue, validValues);
            }
        }
    }
    
    /**
     * Validate date fields
     */
    private void validateDateFields(Map<String, Object> params, List<String> dateFields) 
            throws SecurityValidationException {
        for (String dateField : dateFields) {
            if (params.containsKey(dateField)) {
                validateDateField(dateField, params.get(dateField));
            }
        }
    }
    
    /**
     * Validate individual date field
     */
    private void validateDateField(String fieldName, Object dateValue) throws SecurityValidationException {
        if (dateValue == null) {
            return;
        }
        
        if (dateValue instanceof String) {
            validateDateString(fieldName, (String) dateValue);
        } else if (dateValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dateMap = (Map<String, Object>) dateValue;
            Object value = dateMap.get("value");
            if (value instanceof String) {
                validateDateString(fieldName, (String) value);
            }
        }
    }
    
    /**
     * Validate date string format and range
     */
    private void validateDateString(String fieldName, String dateStr) throws SecurityValidationException {
        if (dateStr == null || dateStr.trim().isEmpty()) {
            return;
        }
        
        // Check for valid date expressions
        Set<String> validExpressions = Set.of(
            "TODAY", "YESTERDAY", "TOMORROW",
            "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
            "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
            "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
        );
        
        String upperDateStr = dateStr.toUpperCase().trim();
        
        // Check for relative expressions like "TODAY+3", "LAST_WEEK-2"
        if (upperDateStr.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$")) {
            return; // Valid relative date
        }
        
        // Check for ISO date format
        if (upperDateStr.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return; // Valid ISO date
        }
        
        // Check for predefined expressions
        if (validExpressions.contains(upperDateStr)) {
            return; // Valid expression
        }
        
        throw new SecurityValidationException("Invalid date format for field " + fieldName + ": " + dateStr);
    }
    
    /**
     * Validate numeric fields
     */
    private void validateNumericFields(Map<String, Object> params, List<String> numericFields) 
            throws SecurityValidationException {
        for (String numericField : numericFields) {
            if (params.containsKey(numericField)) {
                validateNumericField(numericField, params.get(numericField));
            }
        }
    }
    
    /**
     * Validate individual numeric field
     */
    private void validateNumericField(String fieldName, Object numericValue) throws SecurityValidationException {
        if (numericValue == null) {
            return;
        }
        
        if (numericValue instanceof Number) {
            Number number = (Number) numericValue;
            if (number.doubleValue() < 0 || number.doubleValue() > 1_000_000_000) {
                throw new SecurityValidationException("Numeric value out of range for field " + fieldName + 
                    ": " + number);
            }
        } else if (numericValue instanceof String) {
            try {
                double value = Double.parseDouble((String) numericValue);
                if (value < 0 || value > 1_000_000_000) {
                    throw new SecurityValidationException("Numeric value out of range for field " + fieldName + 
                        ": " + value);
                }
            } catch (NumberFormatException e) {
                throw new SecurityValidationException("Invalid numeric format for field " + fieldName + 
                    ": " + numericValue);
            }
        } else if (numericValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> valueMap = (Map<String, Object>) numericValue;
            Object value = valueMap.get("value");
            if (value != null) {
                validateNumericField(fieldName, value);
            }
        }
    }
    
    /**
     * Validate boolean fields
     */
    private void validateBooleanFields(Map<String, Object> params, List<String> booleanFields) 
            throws SecurityValidationException {
        for (String booleanField : booleanFields) {
            if (params.containsKey(booleanField)) {
                validateBooleanField(booleanField, params.get(booleanField));
            }
        }
    }
    
    /**
     * Validate individual boolean field
     */
    private void validateBooleanField(String fieldName, Object booleanValue) throws SecurityValidationException {
        if (booleanValue == null) {
            return;
        }
        
        if (booleanValue instanceof Boolean) {
            return; // Valid boolean
        } else if (booleanValue instanceof String) {
            String strValue = ((String) booleanValue).toLowerCase().trim();
            if (!Set.of("true", "false", "1", "0", "yes", "no").contains(strValue)) {
                throw new SecurityValidationException("Invalid boolean value for field " + fieldName + 
                    ": " + booleanValue);
            }
        } else {
            throw new SecurityValidationException("Invalid boolean type for field " + fieldName + 
                ": " + booleanValue.getClass().getSimpleName());
        }
    }
    
    /**
     * Get allowed fields for a specific module
     */
    private Set<String> getModuleAllowedFields(String moduleType) {
        switch (moduleType.toUpperCase()) {
            case "NC":
                return Set.of(
                    "ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary",
                    "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector",
                    "ncPriority", "ncSupplier", "siteCode", "workOrder",
                    "operationCode", "workCenter", "ncQtyNc", "ncLotQty",
                    "ncBuyer", "dueDate", "nextEscDate", "checkedStatus",
                    "physicalAccountability", "releasedBy", "checkedInBy", "checkedOutBy",
                    "showLine", "showTrace", "limitToLevelOne"
                );
            case "IP":
                return Set.of(
                    "inspection_id", "part_number", "inspector", "inspection_date",
                    "status", "result", "due_date", "work_order", "operation",
                    "failed", "passed", "pending"
                );
            case "DM":
                return Set.of(
                    "document_id", "title", "author", "created_date", "modified_date",
                    "status", "type", "category", "approval_date", "approved",
                    "released", "obsolete"
                );
            default:
                return Set.of(
                    "id", "name", "status", "type", "created_date", "modified_date",
                    "assigned_to", "priority"
                );
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
        }
    }
    
    /**
<<<<<<< HEAD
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
=======
     * Get allowed operators for a specific module
     */
    private Set<String> getModuleAllowedOperators(String moduleType) {
        // All modules use the same operators for now
        return Set.of(
            "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN",
            "IS_NULL", "IS_NOT_NULL", "BETWEEN", "CONTAINS", "STARTS_WITH", "ENDS_WITH"
        );
    }
    
    /**
     * Audit security events for monitoring and compliance
     */
    private void auditSecurityEvent(String eventType, String moduleType, Map<String, Object> params, 
                                  String errorMessage, long duration) {
        
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("timestamp", System.currentTimeMillis());
        auditData.put("eventType", eventType);
        auditData.put("moduleType", moduleType);
        auditData.put("parameterCount", params != null ? params.size() : 0);
        auditData.put("duration", duration);
        
        if (errorMessage != null) {
            auditData.put("errorMessage", errorMessage);
        }
        
        if (params != null) {
            auditData.put("parameterKeys", new ArrayList<>(params.keySet()));
        }
        
        securityAuditLog.info("Security validation event: {}", auditData);
    }
    
    /**
     * Audit security events with user context
     */
    public void auditSecurityEvent(String eventType, String userId, Map<String, Object> context, 
                                 String message, long duration) {
        
        Map<String, Object> auditData = new HashMap<>();
        auditData.put("timestamp", System.currentTimeMillis());
        auditData.put("eventType", eventType);
        auditData.put("userId", userId);
        auditData.put("message", message);
        auditData.put("duration", duration);
        
        if (context != null) {
            auditData.put("context", context);
        }
        
        securityAuditLog.warn("Security event: {}", auditData);
    }
    
    /**
     * Custom exception for security validation failures
     */
    public static class SecurityValidationException extends Exception {
        public SecurityValidationException(String message) {
            super(message);
        }
        
        public SecurityValidationException(String message, Throwable cause) {
            super(message, cause);
        }
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    }
}