package com.tip.service.nls;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.entity.NlsPrompt;
import com.tip.repository.NlsPromptRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * NC Module configuration for Natural Language Search
 * Implements module-specific behavior for Nonconformance queries
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Component
@Slf4j
public class NcModuleConfig implements ModuleConfig {

    private static final String MODULE_TYPE = "NC";
    
    /**
     * Allowed fields for NC module queries
     * These correspond to searchable fields in the NONCONFORM table
     */
    private static final Set<String> ALLOWED_FIELDS = Set.of(
        "ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary", 
        "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector", 
        "ncPriority", "ncSupplier", "siteCode", "workOrder", 
        "operationCode", "workCenter", "ncQtyNc", "ncLotQty",
        "ncBuyer", "dueDate", "nextEscDate", "checkedStatus",
        "physicalAccountability", "releasedBy", "checkedInBy", "checkedOutBy",
        "showLine", "showTrace", "limitToLevelOne"
    );
    
    /**
     * Allowed operators for security validation
     */
    private static final Set<String> ALLOWED_OPERATORS = Set.of(
        "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN", 
        "IS_NULL", "IS_NOT_NULL", "BETWEEN"
    );
    
    /**
     * Field to column ID mapping for TIP query builder compatibility
     * These IDs correspond to the column definitions in the existing query builder
     */
    private static final Map<String, Integer> FIELD_COLUMN_MAP = Map.of(
        "ncNumber", 1,
        "ncStatus", 2, 
        "ncType", 3,
        "nc_date_creat", 4,
        "nc_pn", 5,
        "ncSummary", 6,
        "nc_date_cls", 7,
        "ncWhoResp", 8,
        "ncInspector", 9,
        "ncPriority", 10,
        "ncSupplier", 11,
        "siteCode", 12,
        "workOrder", 13,
        "operationCode", 14,
        "workCenter", 15,
        "ncQtyNc", 16,
        "ncLotQty", 17,
        "ncBuyer", 18,
        "dueDate", 19,
        "nextEscDate", 20,
        "checkedStatus", 21,
        "physicalAccountability", 22,
        "releasedBy", 23,
        "checkedInBy", 24,
        "checkedOutBy", 25
    );
    
    /**
     * Operator to operation ID mapping for TIP query builder compatibility
     */
    private static final Map<String, Integer> OPERATOR_MAP = Map.of(
        "=", 1,
        "!=", 2,
        ">", 3,
        ">=", 4,
        "<", 5,
        "<=", 6,
        "LIKE", 7,
        "IN", 8,
        "NOT_IN", 9,
        "IS_NULL", 10,
        "IS_NOT_NULL", 11,
        "BETWEEN", 12
    );
    
    /**
     * Valid NC status values for validation
     */
    private static final Set<String> VALID_NC_STATUSES = Set.of(
        "NEW", "WCL", "CLS", "INP", "APR", "REJ"
    );
    
    private final NlsPromptRepository promptRepository;
    private final ObjectMapper objectMapper;

    /**
     * Constructor with dependency injection
     * 
     * @param promptRepository repository for system prompts
     */
    @Autowired
    public NcModuleConfig(NlsPromptRepository promptRepository) {
        this.promptRepository = promptRepository;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @Override
    public String getModuleType() {
        return MODULE_TYPE;
    }

    @Override
    public String getSystemPrompt(String userId, String businessUnit) {
        return promptRepository.findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(MODULE_TYPE)
                .map(prompt -> {
                    // Replace template variables
                    return prompt.getPromptText()
                            .replace("{{userId}}", userId != null ? userId : "unknown")
                            .replace("{{businessUnit}}", businessUnit != null ? businessUnit : "default");
                })
                .orElse(getDefaultSystemPrompt(userId, businessUnit));
    }

    @Override
    public Map<String, Object> parseAiResponse(String aiResponse) throws ParseException {
        try {
            // Clean the response - remove markdown code blocks if present
            String cleanedResponse = cleanAiResponse(aiResponse);
            
            TypeReference<Map<String, Object>> typeRef = new TypeReference<Map<String, Object>>() {};
            Map<String, Object> parsed = objectMapper.readValue(cleanedResponse, typeRef);
            
            // Validate structure
            validateParsedResponse(parsed);
            
            return parsed;
            
        } catch (JsonProcessingException e) {
            throw new ParseException("Failed to parse AI response as JSON: " + aiResponse, e);
        }
    }

    @Override
    public Object convertToModuleQuery(Map<String, Object> params) {
        // Create a QueryRequestDTO-like object that matches TIP's expected format
        Map<String, Object> queryDto = new HashMap<>();
        queryDto.put("queryType", "NC");
        
        // Handle special boolean parameters
        if (params.containsKey("showLine")) {
            queryDto.put("showLine", getBooleanParam(params, "showLine", false));
            params.remove("showLine");
        }
        if (params.containsKey("showTrace")) {
            queryDto.put("showTrace", getBooleanParam(params, "showTrace", false));
            params.remove("showTrace");
        }
        if (params.containsKey("limitToLevelOne")) {
            queryDto.put("limitToLevelOne", getBooleanParam(params, "limitToLevelOne", false));
            params.remove("limitToLevelOne");
        }
        
        // Build conditions JSON for regular fields
        Map<String, Object> conditionFields = new HashMap<>(params);
        
        if (!conditionFields.isEmpty()) {
            String conditionsJson = buildConditionsJson(conditionFields);
            queryDto.put("conditions", conditionsJson);
        }
        
        return queryDto;
    }

    @Override
    public Set<String> getAllowedFields() {
        return ALLOWED_FIELDS;
    }

    @Override
    public Set<String> getAllowedOperators() {
        return ALLOWED_OPERATORS;
    }

    @Override
    public Map<String, Integer> getFieldColumnMap() {
        return FIELD_COLUMN_MAP;
    }

    @Override
    public Map<String, Integer> getOperatorMap() {
        return OPERATOR_MAP;
    }

    @Override
    public void validateBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // NC-specific business rule validations
        
        // Validate date fields
        if (params.containsKey("nc_date_creat")) {
            validateDateField(params.get("nc_date_creat"));
        }
        if (params.containsKey("nc_date_cls")) {
            validateDateField(params.get("nc_date_cls"));
        }
        if (params.containsKey("dueDate")) {
            validateDateField(params.get("dueDate"));
        }
        
        // Validate status values
        if (params.containsKey("ncStatus")) {
            validateStatusField(params.get("ncStatus"));
        }
        
        // Validate numeric fields
        if (params.containsKey("ncQtyNc")) {
            validateNumericField(params.get("ncQtyNc"), "ncQtyNc");
        }
        if (params.containsKey("ncLotQty")) {
            validateNumericField(params.get("ncLotQty"), "ncLotQty");
        }
    }

    @Override
    public String getFieldDataType(String fieldName) {
        switch (fieldName) {
            case "nc_date_creat":
            case "nc_date_cls":
            case "dueDate":
            case "nextEscDate":
                return "DATE";
            case "ncQtyNc":
            case "ncLotQty":
                return "INTEGER";
            case "showLine":
            case "showTrace":
            case "limitToLevelOne":
            case "physicalAccountability":
                return "BOOLEAN";
            default:
                return "STRING";
        }
    }

    /**
     * Clean AI response by removing markdown formatting
     * 
     * @param aiResponse raw AI response
     * @return cleaned response
     */
    private String cleanAiResponse(String aiResponse) {
        String cleaned = aiResponse;
        
        // Remove markdown code blocks
        if (aiResponse.contains("```json")) {
            int start = aiResponse.indexOf("```json") + 7;
            int end = aiResponse.lastIndexOf("```");
            if (end > start) {
                cleaned = aiResponse.substring(start, end).trim();
            }
        } else if (aiResponse.contains("```")) {
            int start = aiResponse.indexOf("```") + 3;
            int end = aiResponse.lastIndexOf("```");
            if (end > start) {
                cleaned = aiResponse.substring(start, end).trim();
            }
        }
        
        return cleaned;
    }

    /**
     * Validate parsed AI response structure
     * 
     * @param parsed parsed response map
     * @throws ParseException if structure is invalid
     */
    private void validateParsedResponse(Map<String, Object> parsed) throws ParseException {
        // Check that all fields are allowed
        for (String key : parsed.keySet()) {
            if (!ALLOWED_FIELDS.contains(key)) {
                throw new ParseException("Unexpected field in AI response: " + key);
            }
        }
    }

    /**
     * Build conditions JSON string for TIP query builder
     * 
     * @param fields field conditions
     * @return JSON conditions string
     */
    private String buildConditionsJson(Map<String, Object> fields) {
        try {
            Map<String, Object> conditionsObj = new HashMap<>();
            conditionsObj.put("relation", "AND");
            
            List<Map<String, Object>> conditions = new ArrayList<>();
            
            for (Map.Entry<String, Object> entry : fields.entrySet()) {
                String fieldName = entry.getKey();
                Object fieldValue = entry.getValue();
                
                if (!ALLOWED_FIELDS.contains(fieldName)) {
                    continue; // Skip invalid fields
                }
                
                Integer columnId = FIELD_COLUMN_MAP.get(fieldName);
                if (columnId == null) {
                    continue; // Skip unmapped fields
                }
                
                Map<String, Object> condition = new HashMap<>();
                condition.put("columnValue", columnId);
                
                if (fieldValue instanceof Map) {
                    // Complex condition with operator
                    @SuppressWarnings("unchecked")
                    Map<String, Object> valueMap = (Map<String, Object>) fieldValue;
                    String operator = (String) valueMap.get("operator");
                    Object value = valueMap.get("value");
                    
                    Integer operatorId = OPERATOR_MAP.get(operator);
                    if (operatorId != null) {
                        condition.put("operationValue", operatorId);
                        condition.put("criteriaValue", formatCriteriaValue(value));
                    }
                } else {
                    // Simple equals condition
                    condition.put("operationValue", 1); // Equals
                    condition.put("criteriaValue", formatCriteriaValue(fieldValue));
                }
                
                conditions.add(condition);
            }
            
            conditionsObj.put("conditions", conditions);
            return objectMapper.writeValueAsString(conditionsObj);
            
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to build conditions JSON", e);
        }
    }

    /**
     * Format criteria value for TIP query builder
     * 
     * @param value value to format
     * @return formatted criteria value list
     */
    private List<Object> formatCriteriaValue(Object value) {
        if (value instanceof Collection) {
            return new ArrayList<>((Collection<?>) value);
        } else if (value instanceof Object[]) {
            return Arrays.asList((Object[]) value);
        } else {
            return Collections.singletonList(value);
        }
    }

    /**
     * Get boolean parameter value
     * 
     * @param params parameter map
     * @param key parameter key
     * @param defaultValue default value
     * @return boolean value
     */
    private Boolean getBooleanParam(Map<String, Object> params, String key, boolean defaultValue) {
        Object value = params.get(key);
        if (value instanceof Boolean) {
            return (Boolean) value;
        } else if (value instanceof String) {
            return Boolean.parseBoolean((String) value);
        }
        return defaultValue;
    }

    /**
     * Validate date field value
     * 
     * @param dateValue date value to validate
     * @throws SecurityValidationException if invalid
     */
    private void validateDateField(Object dateValue) throws SecurityValidationException {
        if (dateValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dateMap = (Map<String, Object>) dateValue;
            Object value = dateMap.get("value");
            
            if (value instanceof String) {
                String dateStr = (String) value;
                if (!isValidDateExpression(dateStr)) {
                    throw new SecurityValidationException("Invalid date expression: " + dateStr);
                }
            }
        } else if (dateValue instanceof String) {
            String dateStr = (String) dateValue;
            if (!isValidDateExpression(dateStr)) {
                throw new SecurityValidationException("Invalid date expression: " + dateStr);
            }
        }
    }

    /**
     * Validate status field value
     * 
     * @param statusValue status value to validate
     * @throws SecurityValidationException if invalid
     */
    private void validateStatusField(Object statusValue) throws SecurityValidationException {
        if (statusValue instanceof String) {
            String status = (String) statusValue;
            if (!VALID_NC_STATUSES.contains(status.toUpperCase())) {
                throw new SecurityValidationException("Invalid NC status: " + status);
            }
        } else if (statusValue instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<String> statuses = (Collection<String>) statusValue;
            for (String status : statuses) {
                if (!VALID_NC_STATUSES.contains(status.toUpperCase())) {
                    throw new SecurityValidationException("Invalid NC status: " + status);
                }
            }
        } else if (statusValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> statusMap = (Map<String, Object>) statusValue;
            Object value = statusMap.get("value");
            if (value != null) {
                validateStatusField(value);
            }
        }
    }

    /**
     * Validate numeric field value
     * 
     * @param numericValue numeric value to validate
     * @param fieldName field name for error context
     * @throws SecurityValidationException if invalid
     */
    private void validateNumericField(Object numericValue, String fieldName) throws SecurityValidationException {
        if (numericValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> numericMap = (Map<String, Object>) numericValue;
            Object value = numericMap.get("value");
            if (value != null) {
                validateNumericValue(value, fieldName);
            }
        } else {
            validateNumericValue(numericValue, fieldName);
        }
    }

    /**
     * Validate a numeric value
     * 
     * @param value value to validate
     * @param fieldName field name for error context
     * @throws SecurityValidationException if invalid
     */
    private void validateNumericValue(Object value, String fieldName) throws SecurityValidationException {
        if (value instanceof Number) {
            Number num = (Number) value;
            if (num.doubleValue() < 0) {
                throw new SecurityValidationException("Negative value not allowed for field: " + fieldName);
            }
        } else if (value instanceof String) {
            try {
                double num = Double.parseDouble((String) value);
                if (num < 0) {
                    throw new SecurityValidationException("Negative value not allowed for field: " + fieldName);
                }
            } catch (NumberFormatException e) {
                throw new SecurityValidationException("Invalid numeric value for field: " + fieldName);
            }
        }
    }

    /**
     * Check if a date expression is valid
     * 
     * @param dateStr date expression string
     * @return true if valid
     */
    private boolean isValidDateExpression(String dateStr) {
        Set<String> validExpressions = Set.of(
            "TODAY", "YESTERDAY", "TOMORROW",
            "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
            "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
            "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
        );
        
        // Check for relative expressions with offsets
        if (dateStr.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$")) {
            return true;
        }
        
        // Check for ISO date format
        if (dateStr.matches("^\\d{4}-\\d{2}-\\d{2}$") || 
            dateStr.matches("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}.*$")) {
            return true;
        }
        
        return validExpressions.contains(dateStr.toUpperCase());
    }

    /**
     * Get default system prompt when database prompt is not available
     * 
     * @param userId user ID for context
     * @param businessUnit business unit for context
     * @return default system prompt
     */
    private String getDefaultSystemPrompt(String userId, String businessUnit) {
        return String.format("""
            You are an AI assistant that translates natural language queries about nonconformance (NC) records into structured query parameters for the TIP system.
            
            ### Available Query Fields:
            - NC Number (ncNumber): Human-readable NC number
            - Status (ncStatus): Status of the NC (NEW, WCL, CLS, INP, APR, REJ)
            - Type (ncType): Type code for the NC
            - Part Number (nc_pn): Part number associated with the NC
            - Summary (ncSummary): Description of the NC
            - Date Created (nc_date_creat): Date when NC was created
            - Date Closed (nc_date_cls): Date when NC was closed
            - Assigned To (ncWhoResp): Person responsible for the NC
            - Author/Inspector (ncInspector): Person who created the NC
            - Priority (ncPriority): Priority rating (HIGH, MEDIUM, LOW)
            - Supplier (ncSupplier): Supplier associated with the NC
            - Site Code (siteCode): Site code for the NC
            - Work Order (workOrder): Work order associated with the NC
            - Operation Code (operationCode): Operation code associated with the NC
            - Work Center (workCenter): Work center where the NC occurred
            - Quantity NC (ncQtyNc): Quantity of nonconforming parts
            - Lot Quantity (ncLotQty): Lot quantity
            - Buyer (ncBuyer): Buyer associated with the NC
            - Due Date (dueDate): Due date for the NC
            - Next Escalation Date (nextEscDate): Date for next escalation
            - Checked Status (checkedStatus): Physical accountability status
            - Physical Accountability (physicalAccountability): Physical accountability flag
            - Released By (releasedBy): Person who released the NC
            - Checked In By (checkedInBy): Person who checked in the NC
            - Checked Out By (checkedOutBy): Person who checked out the NC
            
            ### Search Options:
            - Show Line Detail (showLine): Boolean to show line details
            - Show Traceability (showTrace): Boolean to show traceability
            - Limit to Level One (limitToLevelOne): Boolean to limit to level one
            
            ### Response Format:
            Return ONLY a JSON object containing the query parameters, without any explanation.
            
            Current user ID: %s
            Current business unit: %s
            """, userId, businessUnit);
    }
}