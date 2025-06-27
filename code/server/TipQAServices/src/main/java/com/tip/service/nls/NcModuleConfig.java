package com.tip.service.nls;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.repository.NlsPromptRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.text.ParseException;
import java.util.*;

/**
 * NC (Nonconformance) Module Configuration for Natural Language Search
 * 
 * Implements module-specific behavior for the NC module including:
 * - NC-specific system prompts and field mappings
 * - AI response parsing and validation
 * - Query parameter conversion to QueryRequestDTO format
 * - Business rule validation for NC data
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Component
@Slf4j
public class NcModuleConfig implements ModuleConfig {
    
    private static final String MODULE_TYPE = "NC";
    
    // NC module allowed fields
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
    
    // Valid NC status values
    private static final Set<String> VALID_NC_STATUSES = Set.of(
        "NEW", "WCL", "CLS", "INP", "APR", "REJ"
    );
    
    private final NlsPromptRepository promptRepository;
    private final ObjectMapper objectMapper;
    
    @Autowired
    public NcModuleConfig(NlsPromptRepository promptRepository) {
        this.promptRepository = promptRepository;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        
        log.info("NcModuleConfig initialized for NC module");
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
                    String promptText = prompt.getPromptText()
                            .replace("{{userId}}", userId != null ? userId : "unknown")
                            .replace("{{businessUnit}}", businessUnit != null ? businessUnit : "");
                    
                    log.debug("Retrieved NC system prompt for user: {}, length: {}", userId, promptText.length());
                    return promptText;
                })
                .orElse(getDefaultSystemPrompt());
    }
    
    @Override
    public Map<String, Object> parseAiResponse(String aiResponse) throws ParseException {
        try {
            if (aiResponse == null || aiResponse.trim().isEmpty()) {
                throw new ParseException("AI response is empty", 0);
            }
            
            // Clean the response - remove markdown code blocks if present
            String cleanedResponse = cleanJsonResponse(aiResponse);
            
            log.debug("Parsing AI response, original length: {}, cleaned length: {}", 
                    aiResponse.length(), cleanedResponse.length());
            
            TypeReference<Map<String, Object>> typeRef = new TypeReference<Map<String, Object>>() {};
            Map<String, Object> parsed = objectMapper.readValue(cleanedResponse, typeRef);
            
            // Validate structure
            validateParsedResponse(parsed);
            
            log.debug("Successfully parsed AI response with {} parameters", parsed.size());
            return parsed;
            
        } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
            log.error("Failed to parse AI response as JSON: {}", e.getMessage());
            throw new ParseException("Failed to parse AI response as JSON: " + e.getMessage(), 0);
        }
    }
    
    @Override
    public Object convertToModuleQuery(Map<String, Object> params) {
        log.debug("Converting {} parameters to NC module query", params.size());
        
        // Create a simple query object (placeholder for actual QueryRequestDTO)
        Map<String, Object> queryDto = new HashMap<>();
        queryDto.put("queryType", "NC");
        
        // Handle special boolean parameters
        queryDto.put("showLine", getBooleanParam(params, "showLine", false));
        queryDto.put("showTrace", getBooleanParam(params, "showTrace", false));
        queryDto.put("limitToLevelOne", getBooleanParam(params, "limitToLevelOne", false));
        
        // Build conditions for regular fields
        Map<String, Object> conditions = new HashMap<>(params);
        conditions.remove("showLine");
        conditions.remove("showTrace");
        conditions.remove("limitToLevelOne");
        
        if (!conditions.isEmpty()) {
            queryDto.put("conditions", buildConditionsJson(conditions));
        }
        
        log.debug("Created NC query with {} conditions", conditions.size());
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
        log.debug("Validating NC business rules for {} parameters", params.size());
        
        // Validate NC status values
        if (params.containsKey("ncStatus")) {
            validateStatusField(params.get("ncStatus"));
        }
        
        // Validate date fields
        if (params.containsKey("nc_date_creat")) {
            validateDateField("nc_date_creat", params.get("nc_date_creat"));
        }
        
        if (params.containsKey("nc_date_cls")) {
            validateDateField("nc_date_cls", params.get("nc_date_cls"));
        }
        
        // Validate priority values
        if (params.containsKey("ncPriority")) {
            validatePriorityField(params.get("ncPriority"));
        }
        
        log.debug("NC business rule validation completed successfully");
    }
    
    @Override
    public String[] getExampleQueries() {
        return new String[]{
            "Show all high priority NCs created last week",
            "Find NCs assigned to jsmith with status NEW",
            "What NCs are there for part number A12345?",
            "Show open NCs with due date in the next 3 days",
            "Find all NCs with traceability information"
        };
    }
    
    @Override
    public boolean requiresBusinessUnit() {
        return false; // NC module doesn't require business unit
    }
    
    @Override
    public int getMaxQueryLength() {
        return 500; // Standard length for NC queries
    }
    
    @Override
    public int getRateLimit() {
        return 50; // 50 queries per hour for NC module
    }
    
    /**
     * Clean JSON response by removing markdown formatting
     */
    private String cleanJsonResponse(String response) {
        String cleaned = response.trim();
        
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
     * Validate the parsed response structure
     */
    private void validateParsedResponse(Map<String, Object> parsed) throws ParseException {
        // Ensure the response contains only expected fields
        for (String key : parsed.keySet()) {
            if (!ALLOWED_FIELDS.contains(key)) {
                log.warn("Unexpected field in AI response: {}", key);
                throw new ParseException("Unexpected field in AI response: " + key, 0);
            }
        }
    }
    
    /**
     * Get boolean parameter value safely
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
     * Build conditions JSON (simplified version)
     */
    private String buildConditionsJson(Map<String, Object> fields) {
        try {
            Map<String, Object> conditionsObj = new HashMap<>();
            conditionsObj.put("relation", "AND");
            conditionsObj.put("fields", fields);
            
            return objectMapper.writeValueAsString(conditionsObj);
            
        } catch (Exception e) {
            log.error("Failed to build conditions JSON: {}", e.getMessage());
            return "{}";
        }
    }
    
    /**
     * Validate NC status field
     */
    private void validateStatusField(Object statusValue) {
        if (statusValue instanceof String) {
            String status = ((String) statusValue).toUpperCase().trim();
            if (!VALID_NC_STATUSES.contains(status)) {
                throw new IllegalArgumentException("Invalid NC status: " + status + 
                        ". Valid values are: " + VALID_NC_STATUSES);
            }
        } else if (statusValue instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<String> statuses = (Collection<String>) statusValue;
            for (String status : statuses) {
                if (!VALID_NC_STATUSES.contains(status.toUpperCase().trim())) {
                    throw new IllegalArgumentException("Invalid NC status: " + status);
                }
            }
        }
    }
    
    /**
     * Validate date fields
     */
    private void validateDateField(String fieldName, Object dateValue) {
        if (dateValue instanceof String) {
            String dateStr = (String) dateValue;
            if (!isValidDateExpression(dateStr)) {
                throw new IllegalArgumentException("Invalid date expression for " + fieldName + ": " + dateStr);
            }
        } else if (dateValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dateMap = (Map<String, Object>) dateValue;
            Object value = dateMap.get("value");
            if (value instanceof String && !isValidDateExpression((String) value)) {
                throw new IllegalArgumentException("Invalid date expression for " + fieldName + ": " + value);
            }
        }
    }
    
    /**
     * Validate priority field
     */
    private void validatePriorityField(Object priorityValue) {
        Set<String> validPriorities = Set.of("HIGH", "MEDIUM", "LOW");
        
        if (priorityValue instanceof String) {
            String priority = ((String) priorityValue).toUpperCase().trim();
            if (!validPriorities.contains(priority)) {
                throw new IllegalArgumentException("Invalid NC priority: " + priority + 
                        ". Valid values are: " + validPriorities);
            }
        }
    }
    
    /**
     * Check if date expression is valid
     */
    private boolean isValidDateExpression(String dateStr) {
        Set<String> validExpressions = Set.of(
            "TODAY", "YESTERDAY", "TOMORROW",
            "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
            "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
            "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
        );
        
        String upperDateStr = dateStr.toUpperCase().trim();
        
        // Check for exact matches
        if (validExpressions.contains(upperDateStr)) {
            return true;
        }
        
        // Check for relative expressions like "TODAY+3", "LAST_WEEK-2"
        if (upperDateStr.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$")) {
            return true;
        }
        
        // Check for ISO date format
        if (upperDateStr.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return true;
        }
        
        return false;
    }
    
    /**
     * Get default system prompt if none exists in database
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
            """;
    }
}