package com.tip.service.nls;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.dto.QueryRequestDTO;
import com.tip.exception.ParseException;
import com.tip.repository.NlsPromptRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;

/**
 * NC Module configuration for Natural Language Search.
 * Handles NC-specific field mappings, query conversion, and business rules.
 */
@Component
@Slf4j
public class NcModuleConfig implements ModuleConfig {
    
    private static final String MODULE_TYPE = "NC";
    
    // NC-specific allowed fields for security validation
    private static final Set<String> ALLOWED_FIELDS = Set.of(
        "ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary", 
        "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector", 
        "ncPriority", "ncSupplier", "siteCode", "workOrder", 
        "operationCode", "workCenter", "ncQtyNc", "ncLotQty",
        "ncBuyer", "dueDate", "nextEscDate", "checkedStatus",
        "physicalAccountability", "releasedBy", "checkedInBy", "checkedOutBy",
        "showLine", "showTrace", "limitToLevelOne"
    );
    
    // Allowed operators for security validation
    private static final Set<String> ALLOWED_OPERATORS = Set.of(
        "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN", 
        "IS_NULL", "IS_NOT_NULL", "BETWEEN"
    );
    
    // Field to column ID mapping for TIP query builder compatibility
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
        "workCenter", 15
        // Add remaining mappings as needed
    );
    
    // Operator to operation ID mapping for TIP query builder compatibility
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
    
    // Valid NC status values for validation
    private static final Set<String> VALID_NC_STATUSES = Set.of(
        "NEW", "WCL", "CLS", "INP", "APR", "REJ"
    );
    
    // Date validation patterns
    private static final Pattern DATE_PATTERN = Pattern.compile("^\\d{4}-\\d{2}-\\d{2}$");
    private static final Set<String> VALID_DATE_EXPRESSIONS = Set.of(
        "TODAY", "YESTERDAY", "TOMORROW",
        "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
        "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
        "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
    );
    
    private final NlsPromptRepository promptRepository;
    private final ObjectMapper objectMapper;
    
    @Autowired
    public NcModuleConfig(NlsPromptRepository promptRepository) {
        this.promptRepository = promptRepository;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        
        log.info("NcModuleConfig initialized with {} allowed fields and {} operators", 
                ALLOWED_FIELDS.size(), ALLOWED_OPERATORS.size());
    }
    
    @Override
    public String getModuleType() {
        return MODULE_TYPE;
    }
    
    @Override
    public String getSystemPrompt(String userId, String businessUnit) {
        return promptRepository.findActivePromptByModule(MODULE_TYPE)
                .map(prompt -> {
                    // Replace template variables
                    return prompt.getPromptText()
                            .replace("{{userId}}", userId != null ? userId : "unknown")
                            .replace("{{businessUnit}}", businessUnit != null ? businessUnit : "default");
                })
                .orElse(getDefaultSystemPrompt());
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
            
            log.debug("Successfully parsed AI response with {} fields", parsed.size());
            return parsed;
            
        } catch (JsonProcessingException e) {
            log.error("Failed to parse AI response as JSON: {}", aiResponse, e);
            throw new ParseException("Failed to parse AI response as JSON: " + e.getMessage(), 0, aiResponse, e);
        }
    }
    
    @Override
    public Object convertToModuleQuery(Map<String, Object> params) {
        QueryRequestDTO queryDto = new QueryRequestDTO();
        queryDto.setQueryType("NC");
        
        // Handle special boolean parameters
        queryDto.setShowLine(getBooleanParam(params, "showLine", false));
        queryDto.setShowTrace(getBooleanParam(params, "showTrace", false));
        queryDto.setLimitToLevelOne(getBooleanParam(params, "limitToLevelOne", false));
        
        // Build conditions JSON for regular fields
        Map<String, Object> conditionFields = new HashMap<>(params);
        conditionFields.remove("showLine");
        conditionFields.remove("showTrace");
        conditionFields.remove("limitToLevelOne");
        
        if (!conditionFields.isEmpty()) {
            String conditionsJson = buildConditionsJson(conditionFields);
            queryDto.setConditions(conditionsJson);
        }
        
        log.debug("Converted to NC QueryRequestDTO with {} conditions", conditionFields.size());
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
    public void validateBusinessRules(Map<String, Object> params) {
        // NC-specific business rule validations
        
        // Validate date fields
        if (params.containsKey("nc_date_creat")) {
            validateDateField("nc_date_creat", params.get("nc_date_creat"));
        }
        if (params.containsKey("nc_date_cls")) {
            validateDateField("nc_date_cls", params.get("nc_date_cls"));
        }
        if (params.containsKey("dueDate")) {
            validateDateField("dueDate", params.get("dueDate"));
        }
        
        // Validate status values
        if (params.containsKey("ncStatus")) {
            validateStatusField(params.get("ncStatus"));
        }
        
        // Validate numeric fields
        if (params.containsKey("ncQtyNc")) {
            validateNumericField("ncQtyNc", params.get("ncQtyNc"));
        }
        if (params.containsKey("ncLotQty")) {
            validateNumericField("ncLotQty", params.get("ncLotQty"));
        }
        
        log.debug("Business rule validation completed for NC module");
    }
    
    /**
     * Clean AI response by removing markdown code blocks.
     */
    private String cleanAiResponse(String aiResponse) {
        if (aiResponse == null) {
            throw new IllegalArgumentException("AI response cannot be null");
        }
        
        String cleaned = aiResponse.trim();
        
        // Remove markdown code blocks
        if (cleaned.contains("```json")) {
            int start = cleaned.indexOf("```json") + 7;
            int end = cleaned.lastIndexOf("```");
            if (end > start) {
                cleaned = cleaned.substring(start, end).trim();
            }
        } else if (cleaned.contains("```")) {
            int start = cleaned.indexOf("```") + 3;
            int end = cleaned.lastIndexOf("```");
            if (end > start) {
                cleaned = cleaned.substring(start, end).trim();
            }
        }
        
        return cleaned;
    }
    
    /**
     * Validate the structure of parsed AI response.
     */
    private void validateParsedResponse(Map<String, Object> parsed) throws ParseException {
        if (parsed == null || parsed.isEmpty()) {
            throw new ParseException("Parsed AI response is empty", 0);
        }
        
        // Ensure the response contains only expected fields
        for (String key : parsed.keySet()) {
            if (!ALLOWED_FIELDS.contains(key)) {
                throw new ParseException("Unexpected field in AI response: " + key, 0);
            }
        }
    }
    
    /**
     * Build conditions JSON compatible with TIP query builder.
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
                    continue; // Skip invalid fields (already validated by security validator)
                }
                
                Integer columnId = FIELD_COLUMN_MAP.get(fieldName);
                if (columnId == null) {
                    log.warn("No column mapping found for field: {}", fieldName);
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
                    } else {
                        log.warn("Unknown operator: {}", operator);
                        continue;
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
     * Format criteria value for TIP query builder.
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
     * Get boolean parameter with default value.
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
     * Validate date field values.
     */
    private void validateDateField(String fieldName, Object dateValue) {
        if (dateValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dateMap = (Map<String, Object>) dateValue;
            Object value = dateMap.get("value");
            
            if (value instanceof String) {
                String dateStr = (String) value;
                if (!isValidDateExpression(dateStr)) {
                    throw new IllegalArgumentException("Invalid date expression in field " + fieldName + ": " + dateStr);
                }
            }
        } else if (dateValue instanceof String) {
            String dateStr = (String) dateValue;
            if (!isValidDateExpression(dateStr)) {
                throw new IllegalArgumentException("Invalid date expression in field " + fieldName + ": " + dateStr);
            }
        }
    }
    
    /**
     * Validate status field values.
     */
    private void validateStatusField(Object statusValue) {
        if (statusValue instanceof String) {
            String status = (String) statusValue;
            if (!VALID_NC_STATUSES.contains(status.toUpperCase())) {
                throw new IllegalArgumentException("Invalid NC status: " + status);
            }
        } else if (statusValue instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<String> statuses = (Collection<String>) statusValue;
            for (String status : statuses) {
                if (!VALID_NC_STATUSES.contains(status.toUpperCase())) {
                    throw new IllegalArgumentException("Invalid NC status: " + status);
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
     * Validate numeric field values.
     */
    private void validateNumericField(String fieldName, Object numericValue) {
        if (numericValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> numericMap = (Map<String, Object>) numericValue;
            Object value = numericMap.get("value");
            if (value != null && !isNumeric(value)) {
                throw new IllegalArgumentException("Invalid numeric value in field " + fieldName + ": " + value);
            }
        } else if (numericValue != null && !isNumeric(numericValue)) {
            throw new IllegalArgumentException("Invalid numeric value in field " + fieldName + ": " + numericValue);
        }
    }
    
    /**
     * Check if a date expression is valid.
     */
    private boolean isValidDateExpression(String dateStr) {
        if (dateStr == null || dateStr.trim().isEmpty()) {
            return false;
        }
        
        String trimmed = dateStr.trim().toUpperCase();
        
        // Check for relative expressions like "TODAY+3", "LAST_WEEK-2"
        if (trimmed.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$")) {
            return true;
        }
        
        // Check for ISO date format
        if (DATE_PATTERN.matcher(dateStr).matches()) {
            return true;
        }
        
        // Check for standard expressions
        return VALID_DATE_EXPRESSIONS.contains(trimmed);
    }
    
    /**
     * Check if a value is numeric.
     */
    private boolean isNumeric(Object value) {
        if (value instanceof Number) {
            return true;
        }
        if (value instanceof String) {
            try {
                Double.parseDouble((String) value);
                return true;
            } catch (NumberFormatException e) {
                return false;
            }
        }
        return false;
    }
    
    /**
     * Get default system prompt for NC module.
     */
    private String getDefaultSystemPrompt() {
        return """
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
            
            ### Your Task:
            1. Analyze the user's natural language query about NC records
            2. Extract search criteria from the query
            3. Return a JSON object with the appropriate query parameters
            4. Include any relevant search options (showLine, showTrace, limitToLevelOne)
            
            ### Response Format:
            Return ONLY a JSON object containing the query parameters, without any explanation. For example:
            {
              "ncStatus": "NEW",
              "ncPriority": "HIGH"
            }
            
            ### Examples:
            
            User: "Show me all high priority NCs created last week"
            {
              "ncPriority": "HIGH",
              "nc_date_creat": {"operator": ">=", "value": "LAST_WEEK"}
            }
            
            User: "Find NCs assigned to jsmith with status NEW"
            {
              "ncWhoResp": "jsmith",
              "ncStatus": "NEW"
            }
            
            User: "What NCs are there for part number A12345?"
            {
              "nc_pn": "A12345"
            }
            
            User: "Show open NCs with due date in the next 3 days"
            {
              "ncStatus": {"operator": "!=", "value": "CLS"},
              "dueDate": {"operator": "<=", "value": "TODAY+3"}
            }
            
            User: "Find all NCs with traceability information"
            {
              "showTrace": true
            }
            
            Current user ID: {{userId}}
            Current business unit: {{businessUnit}}
            """;
    }
}

/**
 * Placeholder DTO class for query request.
 * This should be replaced with the actual QueryRequestDTO from the TIP system.
 */
class QueryRequestDTO {
    private String queryType;
    private String conditions;
    private Boolean showLine;
    private Boolean showTrace;
    private Boolean limitToLevelOne;
    
    // Getters and setters
    public String getQueryType() { return queryType; }
    public void setQueryType(String queryType) { this.queryType = queryType; }
    
    public String getConditions() { return conditions; }
    public void setConditions(String conditions) { this.conditions = conditions; }
    
    public Boolean getShowLine() { return showLine; }
    public void setShowLine(Boolean showLine) { this.showLine = showLine; }
    
    public Boolean getShowTrace() { return showTrace; }
    public void setShowTrace(Boolean showTrace) { this.showTrace = showTrace; }
    
    public Boolean getLimitToLevelOne() { return limitToLevelOne; }
    public void setLimitToLevelOne(Boolean limitToLevelOne) { this.limitToLevelOne = limitToLevelOne; }
}