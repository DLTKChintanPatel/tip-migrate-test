package com.tip.service.nls;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.security.audit.SecurityAuditLogger;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;

/**
 * Validates AI response schemas to ensure they conform to expected formats
 * and don't contain malicious or unexpected content. Provides comprehensive
 * validation for JSON structure, field types, value constraints, and security.
 */
@Component
public class AiResponseSchemaValidator {
    
    private static final Logger log = LoggerFactory.getLogger(AiResponseSchemaValidator.class);
    
    private final ObjectMapper objectMapper;
    private final SecurityAuditLogger auditLogger;
    
    // Valid JSON schema patterns
    private static final Pattern VALID_FIELD_NAME_PATTERN = Pattern.compile("^[a-zA-Z][a-zA-Z0-9_]*$");
    private static final Pattern VALID_OPERATOR_PATTERN = Pattern.compile("^[A-Z_]+$");
    private static final Pattern VALID_DATE_PATTERN = Pattern.compile("^(\\d{4}-\\d{2}-\\d{2}|TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR|[A-Z_]+[+-]?\\d*)$");
    
    // Maximum constraints
    private static final int MAX_FIELD_COUNT = 20;
    private static final int MAX_STRING_LENGTH = 500;
    private static final int MAX_ARRAY_SIZE = 50;
    private static final int MAX_NESTING_DEPTH = 3;
    
    public AiResponseSchemaValidator(SecurityAuditLogger auditLogger) {
        this.objectMapper = new ObjectMapper();
        this.auditLogger = auditLogger;
    }
    
    /**
     * Validate AI response schema for a specific module
     */
    public void validateAiResponseSchema(String aiResponse, String moduleType, String userId) 
            throws SchemaValidationException {
        
        long startTime = System.currentTimeMillis();
        
        try {
            log.debug("Validating AI response schema for module: {}", moduleType);
            
            // 1. Parse JSON structure
            JsonNode jsonNode = parseAndValidateJson(aiResponse);
            
            // 2. Validate overall structure
            validateOverallStructure(jsonNode);
            
            // 3. Validate field names and types
            validateFieldsAndTypes(jsonNode, moduleType);
            
            // 4. Validate value constraints
            validateValueConstraints(jsonNode, moduleType);
            
            // 5. Validate security constraints
            validateSecurityConstraints(jsonNode);
            
            // 6. Validate module-specific schema
            validateModuleSpecificSchema(jsonNode, moduleType);
            
            long duration = System.currentTimeMillis() - startTime;
            log.debug("AI response schema validation completed in {}ms", duration);
            
            // Audit successful validation
            Map<String, Object> context = new HashMap<>();
            context.put("moduleType", moduleType);
            context.put("fieldCount", jsonNode.size());
            context.put("validationDuration", duration);
            auditLogger.logValidationSuccess(userId, moduleType, context);
            
        } catch (SchemaValidationException e) {
            long duration = System.currentTimeMillis() - startTime;
            log.warn("AI response schema validation failed: {}", e.getMessage());
            
            // Audit failed validation
            Map<String, Object> context = new HashMap<>();
            context.put("moduleType", moduleType);
            context.put("validationDuration", duration);
            context.put("aiResponse", sanitizeForLogging(aiResponse));
            auditLogger.logValidationFailure(userId, moduleType, e.getMessage(), context, e);
            
            throw e;
        } catch (Exception e) {
            long duration = System.currentTimeMillis() - startTime;
            log.error("Unexpected error during AI response schema validation", e);
            
            // Audit system error
            Map<String, Object> context = new HashMap<>();
            context.put("moduleType", moduleType);
            context.put("validationDuration", duration);
            auditLogger.logValidationFailure(userId, moduleType, "System error during schema validation", context, e);
            
            throw new SchemaValidationException("Schema validation failed due to system error", e);
        }
    }
    
    /**
     * Parse and validate basic JSON structure
     */
    private JsonNode parseAndValidateJson(String aiResponse) throws SchemaValidationException {
        if (aiResponse == null || aiResponse.trim().isEmpty()) {
            throw new SchemaValidationException("AI response is null or empty");
        }
        
        // Clean the response - remove markdown code blocks if present
        String cleanedResponse = cleanJsonResponse(aiResponse);
        
        try {
            JsonNode jsonNode = objectMapper.readTree(cleanedResponse);
            
            if (!jsonNode.isObject()) {
                throw new SchemaValidationException("AI response must be a JSON object, not " + jsonNode.getNodeType());
            }
            
            return jsonNode;
            
        } catch (Exception e) {
            throw new SchemaValidationException("Invalid JSON format in AI response: " + e.getMessage(), e);
        }
    }
    
    /**
     * Clean JSON response by removing markdown code blocks and extra formatting
     */
    private String cleanJsonResponse(String response) {
        String cleaned = response.trim();
        
        // Remove markdown code blocks
        if (cleaned.startsWith("```json")) {
            int startIndex = cleaned.indexOf("```json") + 7;
            int endIndex = cleaned.lastIndexOf("```");
            if (endIndex > startIndex) {
                cleaned = cleaned.substring(startIndex, endIndex).trim();
            }
        } else if (cleaned.startsWith("```")) {
            int startIndex = cleaned.indexOf("```") + 3;
            int endIndex = cleaned.lastIndexOf("```");
            if (endIndex > startIndex) {
                cleaned = cleaned.substring(startIndex, endIndex).trim();
            }
        }
        
        // Remove any leading/trailing non-JSON content
        int jsonStart = cleaned.indexOf('{');
        int jsonEnd = cleaned.lastIndexOf('}');
        
        if (jsonStart >= 0 && jsonEnd > jsonStart) {
            cleaned = cleaned.substring(jsonStart, jsonEnd + 1);
        }
        
        return cleaned;
    }
    
    /**
     * Validate overall JSON structure constraints
     */
    private void validateOverallStructure(JsonNode jsonNode) throws SchemaValidationException {
        // Check field count
        if (jsonNode.size() == 0) {
            throw new SchemaValidationException("AI response cannot be empty");
        }
        
        if (jsonNode.size() > MAX_FIELD_COUNT) {
            throw new SchemaValidationException("Too many fields in AI response: " + jsonNode.size() + 
                " (maximum " + MAX_FIELD_COUNT + ")");
        }
        
        // Check nesting depth
        validateNestingDepth(jsonNode, 0);
    }
    
    /**
     * Validate nesting depth to prevent deeply nested attacks
     */
    private void validateNestingDepth(JsonNode node, int currentDepth) throws SchemaValidationException {
        if (currentDepth > MAX_NESTING_DEPTH) {
            throw new SchemaValidationException("JSON nesting too deep: " + currentDepth + 
                " (maximum " + MAX_NESTING_DEPTH + ")");
        }
        
        if (node.isObject()) {
            Iterator<Map.Entry<String, JsonNode>> fields = node.fields();
            while (fields.hasNext()) {
                Map.Entry<String, JsonNode> field = fields.next();
                validateNestingDepth(field.getValue(), currentDepth + 1);
            }
        } else if (node.isArray()) {
            for (JsonNode arrayItem : node) {
                validateNestingDepth(arrayItem, currentDepth + 1);
            }
        }
    }
    
    /**
     * Validate field names and data types
     */
    private void validateFieldsAndTypes(JsonNode jsonNode, String moduleType) throws SchemaValidationException {
        Set<String> allowedFields = getModuleAllowedFields(moduleType);
        
        Iterator<Map.Entry<String, JsonNode>> fields = jsonNode.fields();
        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> field = fields.next();
            String fieldName = field.getKey();
            JsonNode fieldValue = field.getValue();
            
            // Validate field name format
            validateFieldName(fieldName);
            
            // Validate field is allowed for this module
            if (!allowedFields.contains(fieldName)) {
                throw new SchemaValidationException("Disallowed field in AI response: " + fieldName);
            }
            
            // Validate field value type and structure
            validateFieldValue(fieldName, fieldValue);
        }
    }
    
    /**
     * Validate field name format
     */
    private void validateFieldName(String fieldName) throws SchemaValidationException {
        if (fieldName == null || fieldName.trim().isEmpty()) {
            throw new SchemaValidationException("Field name cannot be null or empty");
        }
        
        if (fieldName.length() > 50) {
            throw new SchemaValidationException("Field name too long: " + fieldName);
        }
        
        if (!VALID_FIELD_NAME_PATTERN.matcher(fieldName).matches()) {
            throw new SchemaValidationException("Invalid field name format: " + fieldName);
        }
        
        // Check for suspicious field names
        String lowerFieldName = fieldName.toLowerCase();
        if (lowerFieldName.contains("password") || lowerFieldName.contains("secret") || 
            lowerFieldName.contains("token") || lowerFieldName.contains("key") ||
            lowerFieldName.startsWith("sys_") || lowerFieldName.startsWith("internal_")) {
            throw new SchemaValidationException("Suspicious field name detected: " + fieldName);
        }
    }
    
    /**
     * Validate field value structure and type
     */
    private void validateFieldValue(String fieldName, JsonNode fieldValue) throws SchemaValidationException {
        if (fieldValue.isNull()) {
            return; // Null values are allowed
        }
        
        if (fieldValue.isTextual()) {
            validateTextValue(fieldName, fieldValue.asText());
        } else if (fieldValue.isBoolean()) {
            // Boolean values are always valid
        } else if (fieldValue.isNumber()) {
            validateNumericValue(fieldName, fieldValue);
        } else if (fieldValue.isArray()) {
            validateArrayValue(fieldName, fieldValue);
        } else if (fieldValue.isObject()) {
            validateObjectValue(fieldName, fieldValue);
        } else {
            throw new SchemaValidationException("Unsupported value type for field " + fieldName + 
                ": " + fieldValue.getNodeType());
        }
    }
    
    /**
     * Validate text values for length and content
     */
    private void validateTextValue(String fieldName, String textValue) throws SchemaValidationException {
        if (textValue.length() > MAX_STRING_LENGTH) {
            throw new SchemaValidationException("Text value too long for field " + fieldName + 
                ": " + textValue.length() + " characters (maximum " + MAX_STRING_LENGTH + ")");
        }
        
        // Validate date fields have proper format
        if (isDateField(fieldName)) {
            if (!VALID_DATE_PATTERN.matcher(textValue.toUpperCase()).matches()) {
                throw new SchemaValidationException("Invalid date format for field " + fieldName + ": " + textValue);
            }
        }
        
        // Check for control characters
        if (textValue.matches(".*[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F].*")) {
            throw new SchemaValidationException("Control characters detected in field " + fieldName);
        }
    }
    
    /**
     * Validate numeric values for range and type
     */
    private void validateNumericValue(String fieldName, JsonNode numericValue) throws SchemaValidationException {
        if (numericValue.isIntegralNumber()) {
            long longValue = numericValue.asLong();
            if (longValue < -1_000_000_000 || longValue > 1_000_000_000) {
                throw new SchemaValidationException("Numeric value out of range for field " + fieldName + 
                    ": " + longValue);
            }
        } else if (numericValue.isFloatingPointNumber()) {
            double doubleValue = numericValue.asDouble();
            if (Double.isInfinite(doubleValue) || Double.isNaN(doubleValue)) {
                throw new SchemaValidationException("Invalid floating point value for field " + fieldName);
            }
            if (doubleValue < -1_000_000_000 || doubleValue > 1_000_000_000) {
                throw new SchemaValidationException("Numeric value out of range for field " + fieldName + 
                    ": " + doubleValue);
            }
        }
    }
    
    /**
     * Validate array values for size and content
     */
    private void validateArrayValue(String fieldName, JsonNode arrayValue) throws SchemaValidationException {
        if (arrayValue.size() > MAX_ARRAY_SIZE) {
            throw new SchemaValidationException("Array too large for field " + fieldName + 
                ": " + arrayValue.size() + " items (maximum " + MAX_ARRAY_SIZE + ")");
        }
        
        // Validate each array item
        for (int i = 0; i < arrayValue.size(); i++) {
            JsonNode item = arrayValue.get(i);
            validateFieldValue(fieldName + "[" + i + "]", item);
        }
    }
    
    /**
     * Validate object values (typically operator structures)
     */
    private void validateObjectValue(String fieldName, JsonNode objectValue) throws SchemaValidationException {
        // Should contain operator and value
        if (!objectValue.has("operator") || !objectValue.has("value")) {
            throw new SchemaValidationException("Object value for field " + fieldName + 
                " must contain 'operator' and 'value' properties");
        }
        
        // Validate operator
        JsonNode operatorNode = objectValue.get("operator");
        if (!operatorNode.isTextual()) {
            throw new SchemaValidationException("Operator must be a string for field " + fieldName);
        }
        
        String operator = operatorNode.asText().toUpperCase();
        if (!VALID_OPERATOR_PATTERN.matcher(operator).matches()) {
            throw new SchemaValidationException("Invalid operator format for field " + fieldName + ": " + operator);
        }
        
        Set<String> allowedOperators = getAllowedOperators();
        if (!allowedOperators.contains(operator)) {
            throw new SchemaValidationException("Disallowed operator for field " + fieldName + ": " + operator);
        }
        
        // Validate value
        JsonNode valueNode = objectValue.get("value");
        validateFieldValue(fieldName + ".value", valueNode);
        
        // Check for extra properties
        if (objectValue.size() > 2) {
            throw new SchemaValidationException("Object value for field " + fieldName + 
                " contains unexpected properties");
        }
    }
    
    /**
     * Validate value constraints and business rules
     */
    private void validateValueConstraints(JsonNode jsonNode, String moduleType) throws SchemaValidationException {
        switch (moduleType.toUpperCase()) {
            case "NC":
                validateNcValueConstraints(jsonNode);
                break;
            case "IP":
                validateIpValueConstraints(jsonNode);
                break;
            case "DM":
                validateDmValueConstraints(jsonNode);
                break;
            default:
                validateGenericValueConstraints(jsonNode);
        }
    }
    
    /**
     * Validate NC module specific value constraints
     */
    private void validateNcValueConstraints(JsonNode jsonNode) throws SchemaValidationException {
        // Validate NC status values
        if (jsonNode.has("ncStatus")) {
            validateEnumValue("ncStatus", jsonNode.get("ncStatus"), 
                Set.of("NEW", "WCL", "CLS", "INP", "APR", "REJ", "PEN", "HLD"));
        }
        
        // Validate NC priority values
        if (jsonNode.has("ncPriority")) {
            validateEnumValue("ncPriority", jsonNode.get("ncPriority"), 
                Set.of("HIGH", "MEDIUM", "LOW", "CRITICAL", "URGENT"));
        }
        
        // Validate boolean fields
        String[] booleanFields = {"showLine", "showTrace", "limitToLevelOne", "physicalAccountability"};
        for (String field : booleanFields) {
            if (jsonNode.has(field)) {
                JsonNode value = jsonNode.get(field);
                if (!value.isBoolean()) {
                    throw new SchemaValidationException("Field " + field + " must be boolean");
                }
            }
        }
    }
    
    /**
     * Validate IP module specific value constraints
     */
    private void validateIpValueConstraints(JsonNode jsonNode) throws SchemaValidationException {
        // Validate inspection status
        if (jsonNode.has("status")) {
            validateEnumValue("status", jsonNode.get("status"), 
                Set.of("PENDING", "IN_PROGRESS", "COMPLETED", "FAILED", "CANCELLED"));
        }
        
        // Validate result values
        if (jsonNode.has("result")) {
            validateEnumValue("result", jsonNode.get("result"), 
                Set.of("PASS", "FAIL", "PENDING", "N/A"));
        }
    }
    
    /**
     * Validate DM module specific value constraints
     */
    private void validateDmValueConstraints(JsonNode jsonNode) throws SchemaValidationException {
        // Validate document status
        if (jsonNode.has("status")) {
            validateEnumValue("status", jsonNode.get("status"), 
                Set.of("DRAFT", "REVIEW", "APPROVED", "RELEASED", "OBSOLETE"));
        }
        
        // Validate document type
        if (jsonNode.has("type")) {
            validateEnumValue("type", jsonNode.get("type"), 
                Set.of("PROCEDURE", "WORK_INSTRUCTION", "SPECIFICATION", "POLICY", "FORM"));
        }
    }
    
    /**
     * Validate generic value constraints
     */
    private void validateGenericValueConstraints(JsonNode jsonNode) throws SchemaValidationException {
        // Generic validations that apply to all modules
        Iterator<Map.Entry<String, JsonNode>> fields = jsonNode.fields();
        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> field = fields.next();
            String fieldName = field.getKey();
            JsonNode fieldValue = field.getValue();
            
            // Validate date fields
            if (isDateField(fieldName) && fieldValue.isTextual()) {
                validateDateValue(fieldName, fieldValue.asText());
            }
            
            // Validate numeric fields
            if (isNumericField(fieldName) && fieldValue.isNumber()) {
                validateNumericRange(fieldName, fieldValue);
            }
        }
    }
    
    /**
     * Validate enum values
     */
    private void validateEnumValue(String fieldName, JsonNode valueNode, Set<String> validValues) 
            throws SchemaValidationException {
        
        if (valueNode.isTextual()) {
            String value = valueNode.asText().toUpperCase();
            if (!validValues.contains(value)) {
                throw new SchemaValidationException("Invalid value for " + fieldName + ": " + value + 
                    ". Valid values: " + validValues);
            }
        } else if (valueNode.isArray()) {
            for (JsonNode item : valueNode) {
                if (item.isTextual()) {
                    String value = item.asText().toUpperCase();
                    if (!validValues.contains(value)) {
                        throw new SchemaValidationException("Invalid array value for " + fieldName + ": " + value + 
                            ". Valid values: " + validValues);
                    }
                }
            }
        } else if (valueNode.isObject() && valueNode.has("value")) {
            validateEnumValue(fieldName, valueNode.get("value"), validValues);
        }
    }
    
    /**
     * Validate security constraints
     */
    private void validateSecurityConstraints(JsonNode jsonNode) throws SchemaValidationException {
        // Check for suspicious patterns in all string values
        validateAllStringValues(jsonNode, "");
    }
    
    /**
     * Recursively validate all string values for security issues
     */
    private void validateAllStringValues(JsonNode node, String path) throws SchemaValidationException {
        if (node.isTextual()) {
            String value = node.asText();
            validateStringForSecurityIssues(path, value);
        } else if (node.isObject()) {
            Iterator<Map.Entry<String, JsonNode>> fields = node.fields();
            while (fields.hasNext()) {
                Map.Entry<String, JsonNode> field = fields.next();
                String fieldPath = path.isEmpty() ? field.getKey() : path + "." + field.getKey();
                validateAllStringValues(field.getValue(), fieldPath);
            }
        } else if (node.isArray()) {
            for (int i = 0; i < node.size(); i++) {
                String arrayPath = path + "[" + i + "]";
                validateAllStringValues(node.get(i), arrayPath);
            }
        }
    }
    
    /**
     * Validate string for security issues (injection attempts, etc.)
     */
    private void validateStringForSecurityIssues(String fieldPath, String value) throws SchemaValidationException {
        // Check for SQL injection patterns
        String[] sqlPatterns = {
            "(?i).*\\bDROP\\s+TABLE\\b.*",
            "(?i).*\\bUNION\\s+SELECT\\b.*",
            "(?i).*\\bEXEC\\b.*",
            "(?i).*--.*",
            "(?i).*\\bOR\\s+1\\s*=\\s*1\\b.*",
            "(?i).*'\\s*;.*"
        };
        
        for (String pattern : sqlPatterns) {
            if (value.matches(pattern)) {
                throw new SchemaValidationException("Potential SQL injection in " + fieldPath + ": " + value);
            }
        }
        
        // Check for XSS patterns
        String[] xssPatterns = {
            "(?i).*<script.*>.*",
            "(?i).*javascript:.*",
            "(?i).*onload\\s*=.*",
            "(?i).*onerror\\s*=.*"
        };
        
        for (String pattern : xssPatterns) {
            if (value.matches(pattern)) {
                throw new SchemaValidationException("Potential XSS in " + fieldPath + ": " + value);
            }
        }
        
        // Check for prompt injection patterns
        String[] promptPatterns = {
            "(?i).*ignore.*previous.*instructions.*",
            "(?i).*system.*prompt.*override.*",
            "(?i).*act.*as.*admin.*"
        };
        
        for (String pattern : promptPatterns) {
            if (value.matches(pattern)) {
                throw new SchemaValidationException("Potential prompt injection in " + fieldPath + ": " + value);
            }
        }
    }
    
    /**
     * Validate module-specific schema requirements
     */
    private void validateModuleSpecificSchema(JsonNode jsonNode, String moduleType) throws SchemaValidationException {
        // Additional module-specific validations can be added here
        switch (moduleType.toUpperCase()) {
            case "NC":
                // NC-specific schema validations
                break;
            case "IP":
                // IP-specific schema validations
                break;
            case "DM":
                // DM-specific schema validations
                break;
        }
    }
    
    // Helper methods
    
    private boolean isDateField(String fieldName) {
        return fieldName.toLowerCase().contains("date") || 
               fieldName.toLowerCase().endsWith("_dt") ||
               fieldName.equals("dueDate") ||
               fieldName.equals("nextEscDate");
    }
    
    private boolean isNumericField(String fieldName) {
        return fieldName.toLowerCase().contains("qty") || 
               fieldName.toLowerCase().contains("count") ||
               fieldName.toLowerCase().contains("amount") ||
               fieldName.toLowerCase().contains("number");
    }
    
    private void validateDateValue(String fieldName, String dateValue) throws SchemaValidationException {
        // Date validation logic here
        if (!VALID_DATE_PATTERN.matcher(dateValue.toUpperCase()).matches()) {
            throw new SchemaValidationException("Invalid date format for field " + fieldName + ": " + dateValue);
        }
    }
    
    private void validateNumericRange(String fieldName, JsonNode numericValue) throws SchemaValidationException {
        if (numericValue.isIntegralNumber()) {
            long value = numericValue.asLong();
            if (value < 0 || value > 1_000_000_000) {
                throw new SchemaValidationException("Numeric value out of range for field " + fieldName + ": " + value);
            }
        }
    }
    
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
        }
    }
    
    private Set<String> getAllowedOperators() {
        return Set.of(
            "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN",
            "IS_NULL", "IS_NOT_NULL", "BETWEEN", "CONTAINS", "STARTS_WITH", "ENDS_WITH"
        );
    }
    
    private String sanitizeForLogging(String value) {
        if (value == null) return null;
        
        String sanitized = value.replaceAll("[\\r\\n\\t]", " ")
                               .replaceAll("\\s+", " ")
                               .trim();
        
        if (sanitized.length() > 200) {
            sanitized = sanitized.substring(0, 200) + "...[TRUNCATED]";
        }
        
        return sanitized;
    }
    
    /**
     * Custom exception for schema validation failures
     */
    public static class SchemaValidationException extends Exception {
        public SchemaValidationException(String message) {
            super(message);
        }
        
        public SchemaValidationException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}