# Smart Search Implementation Guide - Pragmatic Modular Architecture

## Overview

This guide outlines the implementation of a pragmatic modular natural language search (NLS) capability for the TIP application. The architecture follows a "build it right the first time" approach that provides essential modularity without over-engineering, starting with the Nonconformance (NC) module.

## Table of Contents

1. [Architectural Overview](#architectural-overview)
2. [Core Components](#core-components)
3. [Database Schema](#database-schema)
4. [Backend Implementation](#backend-implementation)
5. [Frontend Implementation](#frontend-implementation)
6. [Security Implementation](#security-implementation)
7. [Configuration Management](#configuration-management)
8. [Testing Strategy](#testing-strategy)
9. [Implementation Phases](#implementation-phases)
10. [Extension Guide](#extension-guide)

## Architectural Overview

### Design Principles

1. **Essential Modularity**: Build only the modularity needed for NC + one future module
2. **Interface-Driven Design**: Clean contracts without unnecessary abstraction layers
3. **Configuration Over Code**: Store system prompts and field mappings in database
4. **Security First**: Multi-layer validation with module-specific rules
5. **Reusable Components**: Frontend components that work across all modules

### High-Level Flow

1. User enters natural language query in reusable SmartSearch component
2. Frontend calls NlsService with module type and user context
3. NlsService uses ModuleConfig interface to get module-specific behavior
4. AI processes query using module-specific system prompt
5. ModuleConfig converts AI response to module-specific query format
6. Results displayed in existing module grid (e.g., ncList)

### System Components

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  SmartSearch    │    │   NlsService    │    │  ModuleConfig   │
│  Component      │────│   (Core)        │────│  Interface      │
│  (Reusable)     │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  SmartSearch    │    │   AiService     │    │ NcModuleConfig  │
│  Service        │    │  (Azure OpenAI) │    │ (Implementation)│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Core Components

### 1. NlsService (Core Service)

```java
// Location: server/TipQAServices/src/main/java/com/tip/service/NlsService.java
@Service
@Transactional
public class NlsService {
    
    private final AiService aiService;
    private final NlsHistoryRepository historyRepository;
    private final NlsPromptRepository promptRepository;
    private final NlsSecurityValidator securityValidator;
    private final Map<String, ModuleConfig> moduleConfigs;
    
    @Autowired
    public NlsService(
            AiService aiService,
            NlsHistoryRepository historyRepository,
            NlsPromptRepository promptRepository,
            NlsSecurityValidator securityValidator,
            List<ModuleConfig> moduleConfigList) {
        this.aiService = aiService;
        this.historyRepository = historyRepository;
        this.promptRepository = promptRepository;
        this.securityValidator = securityValidator;
        
        // Build module config registry
        this.moduleConfigs = moduleConfigList.stream()
                .collect(Collectors.toMap(ModuleConfig::getModuleType, Function.identity()));
    }
    
    public NlsResponse processQuery(NlsRequest request) {
        try {
            // 1. Get module configuration
            ModuleConfig moduleConfig = getModuleConfig(request.getModuleType());
            
            // 2. Check cache/history first
            String questionHash = generateQuestionHash(request.getQuery());
            Optional<NlsHistory> cachedResult = historyRepository
                    .findByQuestionHashAndUserIdAndModuleType(
                            questionHash, request.getUserId(), request.getModuleType());
            
            if (cachedResult.isPresent() && cachedResult.get().getQueryParams() != null) {
                return buildResponseFromCache(cachedResult.get(), moduleConfig);
            }
            
            // 3. Process with AI
            String systemPrompt = moduleConfig.getSystemPrompt(request.getUserId(), request.getBusinessUnit());
            AiResponse aiResponse = aiService.sendRequest(request.getQuery(), systemPrompt);
            
            // 4. Parse and validate AI response
            Map<String, Object> rawParams = moduleConfig.parseAiResponse(aiResponse.getContent());
            securityValidator.validateQueryParams(request.getModuleType(), rawParams);
            
            // 5. Convert to module-specific format
            Object moduleQuery = moduleConfig.convertToModuleQuery(rawParams);
            
            // 6. Save to history
            NlsHistory historyRecord = saveToHistory(request, questionHash, rawParams, aiResponse);
            
            // 7. Build response
            return buildResponse(moduleQuery, aiResponse, historyRecord);
            
        } catch (Exception e) {
            log.error("Error processing NLS query: {}", request.getQuery(), e);
            throw new NlsProcessingException("Failed to process natural language query", e);
        }
    }
    
    public NlsHistoryResponse getUserHistory(String userId, String moduleType) {
        List<NlsHistory> history = historyRepository
                .findByUserIdAndModuleTypeOrderByLogDateDesc(userId, moduleType, PageRequest.of(0, 10));
        
        List<NlsHistoryItem> items = history.stream()
                .map(h -> new NlsHistoryItem(h.getHistoryId().toString(), h.getQuestion(), h.getLogDate()))
                .collect(Collectors.toList());
        
        return new NlsHistoryResponse(items);
    }
    
    private ModuleConfig getModuleConfig(String moduleType) {
        ModuleConfig config = moduleConfigs.get(moduleType);
        if (config == null) {
            throw new IllegalArgumentException("Unsupported module type: " + moduleType);
        }
        return config;
    }
    
    private String generateQuestionHash(String question) {
        return DigestUtils.sha256Hex(question.toLowerCase().trim());
    }
    
    // Additional helper methods...
}
```

### 2. ModuleConfig Interface

```java
// Location: server/TipQAServices/src/main/java/com/tip/service/nls/ModuleConfig.java
public interface ModuleConfig {
    
    /**
     * Get the module type identifier (e.g., "NC", "IP", "DM")
     */
    String getModuleType();
    
    /**
     * Get the system prompt for this module, with user context
     */
    String getSystemPrompt(String userId, String businessUnit);
    
    /**
     * Parse AI response JSON into structured parameters
     * @param aiResponse Raw JSON response from AI
     * @return Parsed parameters map
     */
    Map<String, Object> parseAiResponse(String aiResponse) throws ParseException;
    
    /**
     * Convert parsed parameters to module-specific query object
     * @param params Validated parameters from AI
     * @return Module-specific query object (e.g., QueryRequestDTO for NC)
     */
    Object convertToModuleQuery(Map<String, Object> params);
    
    /**
     * Get allowed fields for security validation
     */
    Set<String> getAllowedFields();
    
    /**
     * Get allowed operators for security validation
     */
    Set<String> getAllowedOperators();
    
    /**
     * Validate module-specific business rules
     */
    default void validateBusinessRules(Map<String, Object> params) {
        // Default implementation - override if needed
    }
}
```

### 3. NC Module Implementation

```java
// Location: server/TipQAServices/src/main/java/com/tip/service/nls/NcModuleConfig.java
@Component
public class NcModuleConfig implements ModuleConfig {
    
    private static final String MODULE_TYPE = "NC";
    
    private static final Set<String> ALLOWED_FIELDS = Set.of(
        "ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary", 
        "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector", 
        "ncPriority", "ncSupplier", "siteCode", "workOrder", 
        "operationCode", "workCenter", "ncQtyNc", "ncLotQty",
        "ncBuyer", "dueDate", "nextEscDate", "checkedStatus",
        "physicalAccountability", "releasedBy", "checkedInBy", "checkedOutBy",
        "showLine", "showTrace", "limitToLevelOne"
    );
    
    private static final Set<String> ALLOWED_OPERATORS = Set.of(
        "=", "!=", ">", ">=", "<", "<=", "LIKE", "IN", "NOT_IN", 
        "IS_NULL", "IS_NOT_NULL", "BETWEEN"
    );
    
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
    
    private final NlsPromptRepository promptRepository;
    private final ObjectMapper objectMapper;
    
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
        return promptRepository.findActivePromptByModule(MODULE_TYPE)
                .map(prompt -> {
                    // Replace template variables
                    return prompt.getPromptText()
                            .replace("{{userId}}", userId)
                            .replace("{{businessUnit}}", businessUnit);
                })
                .orElse(getDefaultSystemPrompt());
    }
    
    @Override
    public Map<String, Object> parseAiResponse(String aiResponse) throws ParseException {
        try {
            // Clean the response - remove markdown code blocks if present
            String cleanedResponse = aiResponse;
            if (aiResponse.contains("```json")) {
                cleanedResponse = aiResponse.substring(
                    aiResponse.indexOf("```json") + 7,
                    aiResponse.lastIndexOf("```")
                ).trim();
            } else if (aiResponse.contains("```")) {
                cleanedResponse = aiResponse.substring(
                    aiResponse.indexOf("```") + 3,
                    aiResponse.lastIndexOf("```")
                ).trim();
            }
            
            TypeReference<Map<String, Object>> typeRef = new TypeReference<Map<String, Object>>() {};
            Map<String, Object> parsed = objectMapper.readValue(cleanedResponse, typeRef);
            
            // Validate structure
            validateParsedResponse(parsed);
            
            return parsed;
            
        } catch (JsonProcessingException e) {
            throw new ParseException("Failed to parse AI response as JSON: " + aiResponse, 0);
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
        
        // Example: If searching by date, ensure reasonable date range
        if (params.containsKey("nc_date_creat")) {
            validateDateField(params.get("nc_date_creat"));
        }
        
        // Example: Validate status values
        if (params.containsKey("ncStatus")) {
            validateStatusField(params.get("ncStatus"));
        }
    }
    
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
    
    private List<Object> formatCriteriaValue(Object value) {
        if (value instanceof Collection) {
            return new ArrayList<>((Collection<?>) value);
        } else if (value instanceof Object[]) {
            return Arrays.asList((Object[]) value);
        } else {
            return Collections.singletonList(value);
        }
    }
    
    private Boolean getBooleanParam(Map<String, Object> params, String key, boolean defaultValue) {
        Object value = params.get(key);
        if (value instanceof Boolean) {
            return (Boolean) value;
        } else if (value instanceof String) {
            return Boolean.parseBoolean((String) value);
        }
        return defaultValue;
    }
    
    private void validateParsedResponse(Map<String, Object> parsed) throws ParseException {
        // Ensure the response contains only expected fields
        for (String key : parsed.keySet()) {
            if (!ALLOWED_FIELDS.contains(key)) {
                throw new ParseException("Unexpected field in AI response: " + key, 0);
            }
        }
    }
    
    private void validateDateField(Object dateValue) {
        // Implement date validation logic
        if (dateValue instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dateMap = (Map<String, Object>) dateValue;
            Object value = dateMap.get("value");
            
            // Validate date formats and ranges
            if (value instanceof String) {
                String dateStr = (String) value;
                if (!isValidDateExpression(dateStr)) {
                    throw new IllegalArgumentException("Invalid date expression: " + dateStr);
                }
            }
        }
    }
    
    private void validateStatusField(Object statusValue) {
        Set<String> validStatuses = Set.of("NEW", "WCL", "CLS", "INP", "APR", "REJ");
        
        if (statusValue instanceof String) {
            String status = (String) statusValue;
            if (!validStatuses.contains(status.toUpperCase())) {
                throw new IllegalArgumentException("Invalid NC status: " + status);
            }
        } else if (statusValue instanceof Collection) {
            @SuppressWarnings("unchecked")
            Collection<String> statuses = (Collection<String>) statusValue;
            for (String status : statuses) {
                if (!validStatuses.contains(status.toUpperCase())) {
                    throw new IllegalArgumentException("Invalid NC status: " + status);
                }
            }
        }
    }
    
    private boolean isValidDateExpression(String dateStr) {
        // Validate date expressions like "TODAY", "LAST_WEEK", "NEXT_MONTH", etc.
        Set<String> validExpressions = Set.of(
            "TODAY", "YESTERDAY", "TOMORROW",
            "LAST_WEEK", "THIS_WEEK", "NEXT_WEEK",
            "LAST_MONTH", "THIS_MONTH", "NEXT_MONTH",
            "LAST_YEAR", "THIS_YEAR", "NEXT_YEAR"
        );
        
        // Check for relative expressions like "TODAY+3", "LAST_WEEK-2"
        if (dateStr.matches("^(TODAY|YESTERDAY|TOMORROW|LAST_WEEK|THIS_WEEK|NEXT_WEEK|LAST_MONTH|THIS_MONTH|NEXT_MONTH|LAST_YEAR|THIS_YEAR|NEXT_YEAR)[+-]?\\d*$")) {
            return true;
        }
        
        // Check for ISO date format
        if (dateStr.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return true;
        }
        
        return validExpressions.contains(dateStr.toUpperCase());
    }
    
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
```

## Database Schema

```sql
-- Location: Database migration scripts
-- File: server/TipQAServices/src/main/resources/db/migration/V1__Create_NLS_Tables.sql

-- NLS Prompts Table - Stores system prompts for AI
CREATE TABLE nls_prompts (
    prompt_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    module_type VARCHAR(10) NOT NULL,  -- 'NC', 'IP', 'DM', etc.
    prompt_text NVARCHAR(MAX) NOT NULL,
    is_active BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    created_by BIGINT,
    modified_at DATETIME2,
    modified_by BIGINT,
    
    CONSTRAINT ck_nls_prompts_module_type CHECK (module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'))
);

-- NLS History Table - Stores user query history
CREATE TABLE nls_history (
    history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    module_type VARCHAR(10) NOT NULL,
    question NVARCHAR(MAX) NOT NULL,
    question_hash VARCHAR(64) NOT NULL,
    query_params NVARCHAR(MAX),  -- JSON of parsed parameters
    log_date DATETIME2 DEFAULT GETDATE(),
    ai_model VARCHAR(50),
    prompt_tokens INT,
    completion_tokens INT,
    cost DECIMAL(10,4),
    
    CONSTRAINT ck_nls_history_module_type CHECK (module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'))
);

-- NLS Settings Table - Configuration settings
CREATE TABLE nls_settings (
    setting_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    value NVARCHAR(MAX) NOT NULL,
    module_type VARCHAR(10), -- NULL for global settings
    description NVARCHAR(500),
    modified_at DATETIME2 DEFAULT GETDATE(),
    modified_by BIGINT,
    
    CONSTRAINT uq_nls_settings_name_module UNIQUE (name, module_type)
);

-- Indexes for performance
CREATE INDEX idx_nls_prompts_module_active ON nls_prompts(module_type, is_active);
CREATE INDEX idx_nls_history_user_module ON nls_history(user_id, module_type);
CREATE INDEX idx_nls_history_hash ON nls_history(question_hash);
CREATE INDEX idx_nls_history_date ON nls_history(log_date DESC);
CREATE INDEX idx_nls_settings_name ON nls_settings(name);

-- Insert default NC system prompt
INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
    'NC',
    'You are an AI assistant that translates natural language queries about nonconformance (NC) records into structured query parameters for the TIP system.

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
1. Analyze the user''s natural language query about NC records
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
Current business unit: {{businessUnit}}',
    1,
    GETDATE(),
    1
);

-- Insert default global settings
INSERT INTO nls_settings (name, value, description, modified_at, modified_by) VALUES 
('ai.max_tokens', '1000', 'Maximum tokens for AI responses', GETDATE(), 1),
('ai.temperature', '0.7', 'AI response temperature setting', GETDATE(), 1),
('cache.enabled', 'true', 'Enable query result caching', GETDATE(), 1),
('cache.ttl_hours', '24', 'Cache time-to-live in hours', GETDATE(), 1),
('security.max_query_length', '500', 'Maximum natural language query length', GETDATE(), 1);
```

## Backend Implementation

### Data Models

```java
// Location: server/TipQAServices/src/main/java/com/tip/dto/nls/

// NlsRequest.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsRequest {
    private String query;
    private String moduleType;
    private String userId;
    private String businessUnit;
    
    @JsonIgnore
    public void validate() {
        if (StringUtils.isBlank(query)) {
            throw new IllegalArgumentException("Query cannot be empty");
        }
        if (StringUtils.isBlank(moduleType)) {
            throw new IllegalArgumentException("Module type cannot be empty");
        }
        if (StringUtils.isBlank(userId)) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }
        if (query.length() > 500) {
            throw new IllegalArgumentException("Query too long (max 500 characters)");
        }
    }
}

// NlsResponse.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsResponse {
    private String queryId;
    private Object queryParams;  // Module-specific query object
    private String message;
    private String messageType;  // "info", "warning", "error"
    private Integer promptTokens;
    private Integer completionTokens;
    private Double cost;
    private Boolean fromCache;
    
    public static NlsResponse success(String queryId, Object queryParams) {
        return new NlsResponse(queryId, queryParams, null, "info", null, null, null, false);
    }
    
    public static NlsResponse cached(String queryId, Object queryParams) {
        return new NlsResponse(queryId, queryParams, "Result from cache", "info", null, null, null, true);
    }
    
    public static NlsResponse error(String message) {
        return new NlsResponse(null, null, message, "error", null, null, null, false);
    }
}

// NlsHistoryRequest.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryRequest {
    private String userId;
    private String moduleType;
    private Integer limit = 10;
}

// NlsHistoryResponse.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryResponse {
    private List<NlsHistoryItem> questions;
}

// NlsHistoryItem.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryItem {
    private String queryId;
    private String question;
    private LocalDateTime timestamp;
}

// AiResponse.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiResponse {
    private String content;
    private String modelName;
    private Integer promptTokens;
    private Integer completionTokens;
    private Double cost;
    
    public Double calculateCost() {
        // Azure OpenAI pricing calculation
        // These rates should be configurable
        double promptRate = 0.0015 / 1000;  // $0.0015 per 1K prompt tokens
        double completionRate = 0.002 / 1000;  // $0.002 per 1K completion tokens
        
        double promptCost = (promptTokens != null ? promptTokens : 0) * promptRate;
        double completionCost = (completionTokens != null ? completionTokens : 0) * completionRate;
        
        return promptCost + completionCost;
    }
}
```

### Entity Classes

```java
// Location: server/TipQADataModel/src/main/java/com/tip/entity/

// NlsPrompt.java
@Entity
@Table(name = "nls_prompts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsPrompt {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prompt_id")
    private Long promptId;
    
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @Column(name = "prompt_text", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String promptText;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "created_by")
    private Long createdBy;
    
    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (modifiedAt == null) {
            modifiedAt = LocalDateTime.now();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }
}

// NlsHistory.java
@Entity
@Table(name = "nls_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "history_id")
    private Long historyId;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "module_type", nullable = false, length = 10)
    private String moduleType;
    
    @Column(name = "question", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String question;
    
    @Column(name = "question_hash", nullable = false, length = 64)
    private String questionHash;
    
    @Column(name = "query_params", columnDefinition = "NVARCHAR(MAX)")
    private String queryParams;  // JSON string
    
    @Column(name = "log_date", nullable = false)
    private LocalDateTime logDate;
    
    @Column(name = "ai_model", length = 50)
    private String aiModel;
    
    @Column(name = "prompt_tokens")
    private Integer promptTokens;
    
    @Column(name = "completion_tokens")
    private Integer completionTokens;
    
    @Column(name = "cost", precision = 10, scale = 4)
    private Double cost;
    
    @PrePersist
    protected void onCreate() {
        if (logDate == null) {
            logDate = LocalDateTime.now();
        }
    }
}

// NlsSetting.java
@Entity
@Table(name = "nls_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsSetting {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "setting_id")
    private Long settingId;
    
    @Column(name = "name", nullable = false, length = 100)
    private String name;
    
    @Column(name = "value", nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String value;
    
    @Column(name = "module_type", length = 10)
    private String moduleType;  // NULL for global settings
    
    @Column(name = "description", length = 500)
    private String description;
    
    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;
    
    @Column(name = "modified_by")
    private Long modifiedBy;
    
    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        modifiedAt = LocalDateTime.now();
    }
}
```

### Repository Interfaces

```java
// Location: server/TipQAServices/src/main/java/com/tip/repository/

// NlsPromptRepository.java
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {
    
    Optional<NlsPrompt> findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    List<NlsPrompt> findByModuleTypeAndIsActiveTrue(String moduleType);
    
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true ORDER BY p.createdAt DESC")
    List<NlsPrompt> findActivePromptsByModule(@Param("moduleType") String moduleType);
    
    default Optional<NlsPrompt> findActivePromptByModule(String moduleType) {
        return findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(moduleType);
    }
}

// NlsHistoryRepository.java
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {
    
    Optional<NlsHistory> findByQuestionHashAndUserIdAndModuleType(String questionHash, Long userId, String moduleType);
    
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType, Pageable pageable);
    
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType);
    
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType AND h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentHistory(@Param("userId") Long userId, @Param("moduleType") String moduleType, @Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    Long countUserQueriesSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
}

// NlsSettingRepository.java
@Repository
public interface NlsSettingRepository extends JpaRepository<NlsSetting, Long> {
    
    Optional<NlsSetting> findByNameAndModuleType(String name, String moduleType);
    
    Optional<NlsSetting> findByNameAndModuleTypeIsNull(String name);
    
    List<NlsSetting> findByModuleType(String moduleType);
    
    List<NlsSetting> findByModuleTypeIsNull();  // Global settings
    
    default Optional<NlsSetting> findSetting(String name, String moduleType) {
        // Try module-specific first, then global
        Optional<NlsSetting> moduleSetting = findByNameAndModuleType(name, moduleType);
        if (moduleSetting.isPresent()) {
            return moduleSetting;
        }
        return findByNameAndModuleTypeIsNull(name);
    }
}
```

### REST Controller

```java
// Location: server/TipQAWeb/src/main/java/com/tip/controller/NlsController.java
@RestController
@RequestMapping("/api/nls")
@CrossOrigin(origins = "*")
@Slf4j
public class NlsController {
    
    private final NlsService nlsService;
    
    @Autowired
    public NlsController(NlsService nlsService) {
        this.nlsService = nlsService;
    }
    
    @PostMapping("/search")
    public ResponseEntity<NlsResponse> search(@RequestBody NlsRequest request) {
        try {
            // Validate request
            request.validate();
            
            log.info("Processing NLS search request: user={}, module={}, query='{}'", 
                    request.getUserId(), request.getModuleType(), request.getQuery());
            
            NlsResponse response = nlsService.processQuery(request);
            
            log.info("NLS search completed: queryId={}, fromCache={}", 
                    response.getQueryId(), response.getFromCache());
            
            return ResponseEntity.ok(response);
            
        } catch (IllegalArgumentException e) {
            log.warn("Invalid NLS search request: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(NlsResponse.error("Invalid request: " + e.getMessage()));
        } catch (NlsProcessingException e) {
            log.error("NLS processing error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(NlsResponse.error("Search processing failed. Please try again."));
        } catch (Exception e) {
            log.error("Unexpected error in NLS search", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(NlsResponse.error("An unexpected error occurred. Please try again."));
        }
    }
    
    @GetMapping("/history")
    public ResponseEntity<NlsHistoryResponse> getHistory(
            @RequestParam String userId,
            @RequestParam String moduleType,
            @RequestParam(defaultValue = "10") Integer limit) {
        try {
            NlsHistoryRequest request = new NlsHistoryRequest(userId, moduleType, limit);
            NlsHistoryResponse response = nlsService.getUserHistory(userId, moduleType);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error retrieving NLS history for user {} and module {}", userId, moduleType, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new NlsHistoryResponse(Collections.emptyList()));
        }
    }
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", LocalDateTime.now());
        health.put("service", "Natural Language Search");
        
        return ResponseEntity.ok(health);
    }
}
```

### AI Service Implementation

```java
// Location: server/TipQAServices/src/main/java/com/tip/service/AiService.java
@Service
@Slf4j
public class AiService {
    
    private final RestTemplate restTemplate;
    private final String apiKey;
    private final String endpoint;
    private final String deploymentName;
    private final NlsSettingRepository settingRepository;
    
    @Autowired
    public AiService(
            @Value("${ai.azure.key}") String apiKey,
            @Value("${ai.azure.endpoint}") String endpoint,
            @Value("${ai.azure.deployment}") String deploymentName,
            NlsSettingRepository settingRepository) {
        this.restTemplate = new RestTemplate();
        this.apiKey = apiKey;
        this.endpoint = endpoint;
        this.deploymentName = deploymentName;
        this.settingRepository = settingRepository;
        
        // Configure RestTemplate timeouts
        HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();
        factory.setConnectTimeout(30000); // 30 seconds
        factory.setReadTimeout(60000);    // 60 seconds
        this.restTemplate.setRequestFactory(factory);
    }
    
    public AiResponse sendRequest(String userQuery, String systemPrompt) {
        try {
            String url = String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-05-15", 
                    endpoint, deploymentName);
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("api-key", apiKey);
            
            // Build messages
            List<Map<String, Object>> messages = Arrays.asList(
                Map.of("role", "system", "content", systemPrompt),
                Map.of("role", "user", "content", userQuery)
            );
            
            // Get settings from database
            Integer maxTokens = getIntSetting("ai.max_tokens", 1000);
            Double temperature = getDoubleSetting("ai.temperature", 0.7);
            
            Map<String, Object> requestBody = Map.of(
                "messages", messages,
                "temperature", temperature,
                "top_p", 0.95,
                "max_tokens", maxTokens,
                "frequency_penalty", 0,
                "presence_penalty", 0
            );
            
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            log.debug("Sending request to Azure OpenAI: url={}, deployment={}", url, deploymentName);
            
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, entity, Map.class);
            
            return parseAiResponse(response.getBody());
            
        } catch (HttpClientErrorException e) {
            log.error("Azure OpenAI client error: status={}, body={}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new AiServiceException("AI service client error: " + e.getMessage(), e);
        } catch (HttpServerErrorException e) {
            log.error("Azure OpenAI server error: status={}, body={}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new AiServiceException("AI service server error: " + e.getMessage(), e);
        } catch (ResourceAccessException e) {
            log.error("Azure OpenAI connection error", e);
            throw new AiServiceException("AI service connection error: " + e.getMessage(), e);
        } catch (Exception e) {
            log.error("Unexpected error calling Azure OpenAI", e);
            throw new AiServiceException("AI service error: " + e.getMessage(), e);
        }
    }
    
    @SuppressWarnings("unchecked")
    private AiResponse parseAiResponse(Map<String, Object> responseBody) {
        try {
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            Map<String, Object> choice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) choice.get("message");
            String content = (String) message.get("content");
            
            Map<String, Object> usage = (Map<String, Object>) responseBody.get("usage");
            Integer promptTokens = (Integer) usage.get("prompt_tokens");
            Integer completionTokens = (Integer) usage.get("completion_tokens");
            
            AiResponse aiResponse = new AiResponse();
            aiResponse.setContent(content);
            aiResponse.setModelName(deploymentName);
            aiResponse.setPromptTokens(promptTokens);
            aiResponse.setCompletionTokens(completionTokens);
            aiResponse.setCost(aiResponse.calculateCost());
            
            log.debug("AI response parsed: promptTokens={}, completionTokens={}, cost={}", 
                    promptTokens, completionTokens, aiResponse.getCost());
            
            return aiResponse;
            
        } catch (Exception e) {
            log.error("Error parsing AI response: {}", responseBody, e);
            throw new AiServiceException("Failed to parse AI response", e);
        }
    }
    
    private Integer getIntSetting(String name, Integer defaultValue) {
        return settingRepository.findSetting(name, null)
                .map(setting -> Integer.parseInt(setting.getValue()))
                .orElse(defaultValue);
    }
    
    private Double getDoubleSetting(String name, Double defaultValue) {
        return settingRepository.findSetting(name, null)
                .map(setting -> Double.parseDouble(setting.getValue()))
                .orElse(defaultValue);
    }
}

// Custom exception classes
public class AiServiceException extends RuntimeException {
    public AiServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}

public class NlsProcessingException extends RuntimeException {
    public NlsProcessingException(String message, Throwable cause) {
        super(message, cause);
    }
}

public class ParseException extends Exception {
    public ParseException(String message, int errorOffset) {
        super(message);
    }
}
```

## Frontend Implementation

### SmartSearch Component

```typescript
// Location: client/src/sm_client/app/components/smart-search/smart-search.component.ts
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SmartSearchService } from './smart-search.service';

@Component({
  selector: 'tip-smart-search',
  templateUrl: './smart-search.html',
  styleUrls: ['./smart-search.css']
})
export class SmartSearchComponent implements OnInit {
  @Input() moduleType: string = '';
  @Input() lang: any = {};
  @Input() placeholder?: string;
  @Input() exampleQueries?: string[] = [];
  @Output() searchResult = new EventEmitter<any>();
  @Output() searchError = new EventEmitter<string>();

  searchQuery: string = '';
  isSearching: boolean = false;
  recentQueries: string[] = [];
  showHistory: boolean = false;
  showExamples: boolean = false;

  constructor(private smartSearchService: SmartSearchService) {}

  ngOnInit(): void {
    this.loadRecentQueries();
    this.setDefaultExamples();
  }

  performSearch(): void {
    if (!this.searchQuery.trim()) {
      return;
    }

    if (this.searchQuery.length > 500) {
      this.searchError.emit('Search query too long (maximum 500 characters)');
      return;
    }

    this.isSearching = true;
    this.showHistory = false;
    this.showExamples = false;

    this.smartSearchService.search(this.searchQuery, this.moduleType)
      .subscribe({
        next: (response) => {
          this.isSearching = false;
          
          if (response.messageType === 'error') {
            this.searchError.emit(response.message);
          } else {
            // Emit the query parameters to parent component
            this.searchResult.emit({
              params: response.queryParams,
              querySource: 'NLS',
              fromCache: response.fromCache,
              queryId: response.queryId
            });
            
            // Add to recent queries if not from cache
            if (!response.fromCache) {
              this.addToRecentQueries(this.searchQuery);
            }
            
            // Clear the search input
            this.searchQuery = '';
          }
        },
        error: (error) => {
          this.isSearching = false;
          console.error('Smart search error:', error);
          this.searchError.emit('Search failed. Please try again.');
        }
      });
  }

  selectQuery(query: string): void {
    this.searchQuery = query;
    this.showHistory = false;
    this.showExamples = false;
    this.performSearch();
  }

  toggleHistory(): void {
    if (this.recentQueries.length === 0) {
      this.loadRecentQueries();
    }
    this.showHistory = !this.showHistory;
    this.showExamples = false;
  }

  toggleExamples(): void {
    this.showExamples = !this.showExamples;
    this.showHistory = false;
  }

  clearQuery(): void {
    this.searchQuery = '';
    this.showHistory = false;
    this.showExamples = false;
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.performSearch();
    } else if (event.key === 'Escape') {
      this.clearQuery();
    }
  }

  private loadRecentQueries(): void {
    this.smartSearchService.getRecentQueries(this.moduleType)
      .subscribe({
        next: (queries) => {
          this.recentQueries = queries;
        },
        error: (error) => {
          console.error('Error loading recent queries:', error);
          this.recentQueries = [];
        }
      });
  }

  private addToRecentQueries(query: string): void {
    // Add to local list immediately for better UX
    if (!this.recentQueries.includes(query)) {
      this.recentQueries.unshift(query);
      if (this.recentQueries.length > 10) {
        this.recentQueries.pop();
      }
    }
  }

  private setDefaultExamples(): void {
    if (!this.exampleQueries || this.exampleQueries.length === 0) {
      // Set default examples based on module type
      switch (this.moduleType) {
        case 'NC':
          this.exampleQueries = [
            'Show all high priority NCs created last week',
            'Find NCs assigned to me with status NEW',
            'What NCs are there for part number A12345?',
            'Show open NCs with due date in the next 3 days'
          ];
          break;
        case 'IP':
          this.exampleQueries = [
            'Show inspections for part A12345',
            'Find failed inspections from last week',
            'Show my pending inspections'
          ];
          break;
        default:
          this.exampleQueries = [
            'Show records created today',
            'Find records assigned to me',
            'Show high priority items'
          ];
      }
    }
  }

  // Getter for placeholder text
  get searchPlaceholder(): string {
    if (this.placeholder) {
      return this.placeholder;
    }
    
    const moduleMap: { [key: string]: string } = {
      'NC': 'Ask about nonconformances... (e.g., "Show high priority NCs created last week")',
      'IP': 'Ask about inspections... (e.g., "Show failed inspections for part A12345")',
      'DM': 'Ask about documents... (e.g., "Show documents modified this week")',
      'default': 'Ask a question in plain English...'
    };
    
    return moduleMap[this.moduleType] || moduleMap['default'];
  }
}
```

### SmartSearch HTML Template

```html
<!-- Location: client/src/sm_client/app/components/smart-search/smart-search.html -->
<div class="smart-search-container">
  <!-- Main search input -->
  <div class="row">
    <div class="col-md-12">
      <div class="input-group smart-search-input-group">
        <div class="input-group-prepend">
          <span class="input-group-text smart-search-icon">
            <i class="fa fa-magic" title="Natural Language Search"></i>
          </span>
        </div>
        
        <input 
          type="text" 
          class="form-control smart-search-input" 
          [(ngModel)]="searchQuery" 
          [placeholder]="searchPlaceholder"
          (keydown)="onKeyPress($event)"
          [disabled]="isSearching"
          maxlength="500"
        />
        
        <div class="input-group-append">
          <!-- Search button -->
          <button 
            class="btn btn-primary smart-search-btn" 
            type="button" 
            (click)="performSearch()"
            [disabled]="isSearching || !searchQuery.trim()"
            title="Search"
          >
            <span *ngIf="isSearching" class="spinner-border spinner-border-sm" role="status"></span>
            <i *ngIf="!isSearching" class="fa fa-search"></i>
          </button>
          
          <!-- History button -->
          <button 
            class="btn btn-outline-secondary" 
            type="button" 
            (click)="toggleHistory()"
            [class.active]="showHistory"
            title="Recent searches"
            [disabled]="isSearching"
          >
            <i class="fa fa-history"></i>
          </button>
          
          <!-- Examples button -->
          <button 
            class="btn btn-outline-info" 
            type="button" 
            (click)="toggleExamples()"
            [class.active]="showExamples"
            title="Example queries"
            [disabled]="isSearching"
          >
            <i class="fa fa-lightbulb-o"></i>
          </button>
          
          <!-- Clear button -->
          <button 
            class="btn btn-outline-secondary" 
            type="button" 
            (click)="clearQuery()"
            [disabled]="isSearching || !searchQuery"
            title="Clear"
          >
            <i class="fa fa-times"></i>
          </button>
        </div>
      </div>
      
      <!-- Character counter -->
      <div class="small text-muted mt-1" *ngIf="searchQuery.length > 400">
        {{ searchQuery.length }}/500 characters
      </div>
    </div>
  </div>
  
  <!-- Example queries dropdown -->
  <div class="smart-search-dropdown" *ngIf="showExamples && exampleQueries.length > 0">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <strong>
          <i class="fa fa-lightbulb-o"></i>
          Example Queries
        </strong>
        <button type="button" class="btn btn-sm btn-outline-secondary" (click)="toggleExamples()">
          <i class="fa fa-times"></i>
        </button>
      </div>
      <div class="card-body p-2">
        <div class="example-query-grid">
          <button 
            *ngFor="let example of exampleQueries; trackBy: function(index) { return index }" 
            class="btn btn-outline-primary btn-sm example-query-btn"
            (click)="selectQuery(example)"
            [title]="example"
          >
            <i class="fa fa-play-circle-o"></i>
            {{ example }}
          </button>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Recent queries dropdown -->
  <div class="smart-search-dropdown" *ngIf="showHistory">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <strong>
          <i class="fa fa-history"></i>
          Recent Searches
        </strong>
        <button type="button" class="btn btn-sm btn-outline-secondary" (click)="toggleHistory()">
          <i class="fa fa-times"></i>
        </button>
      </div>
      <div class="card-body p-0" *ngIf="recentQueries.length > 0">
        <div class="list-group list-group-flush">
          <button 
            *ngFor="let query of recentQueries; trackBy: function(index) { return index }"
            class="list-group-item list-group-item-action recent-query-item"
            (click)="selectQuery(query)"
            [title]="query"
          >
            <i class="fa fa-clock-o text-muted"></i>
            {{ query }}
          </button>
        </div>
      </div>
      <div class="card-body text-center text-muted" *ngIf="recentQueries.length === 0">
        <i class="fa fa-info-circle"></i>
        No recent searches
      </div>
    </div>
  </div>
  
  <!-- Quick tips -->
  <div class="smart-search-tips mt-2" *ngIf="!showHistory && !showExamples && !isSearching">
    <small class="text-muted">
      <i class="fa fa-info-circle"></i>
      <strong>Tips:</strong>
      Try natural language like "Show high priority items from last week" or "Find records assigned to John"
      <span class="d-none d-md-inline">
        • Press <kbd>Enter</kbd> to search • Press <kbd>Esc</kbd> to clear
      </span>
    </small>
  </div>
</div>
```

### SmartSearch CSS Styles

```css
/* Location: client/src/sm_client/app/components/smart-search/smart-search.css */

.smart-search-container {
  margin-bottom: 1rem;
}

.smart-search-input-group {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 0.375rem;
  overflow: hidden;
}

.smart-search-input {
  border: none;
  font-size: 1rem;
  padding: 0.75rem 1rem;
}

.smart-search-input:focus {
  border: none;
  box-shadow: none;
}

.smart-search-icon {
  background-color: #f8f9fa;
  border: none;
  color: #6c757d;
}

.smart-search-btn {
  border: none;
  padding: 0.75rem 1rem;
  min-width: 50px;
}

.smart-search-btn:disabled {
  opacity: 0.6;
}

.smart-search-dropdown {
  position: relative;
  z-index: 1000;
  margin-top: 0.5rem;
}

.smart-search-dropdown .card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #dee2e6;
}

.example-query-grid {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.example-query-btn {
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.example-query-btn:hover {
  background-color: #e7f3ff;
  border-color: #0d6efd;
}

.recent-query-item {
  padding: 0.75rem 1rem;
  border: none;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.recent-query-item:hover {
  background-color: #f8f9fa;
}

.recent-query-item i {
  margin-right: 0.5rem;
}

.smart-search-tips {
  font-size: 0.875rem;
}

.smart-search-tips kbd {
  font-size: 0.75rem;
  padding: 0.1rem 0.3rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .smart-search-input-group .btn {
    padding: 0.5rem;
  }
  
  .example-query-grid {
    max-height: 200px;
    overflow-y: auto;
  }
  
  .smart-search-tips .d-none.d-md-inline {
    display: none !important;
  }
}

/* Loading animation */
.spinner-border-sm {
  width: 1rem;
  height: 1rem;
}

/* Active state for toggle buttons */
.btn.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: white;
}

/* Focus styles */
.smart-search-input:focus {
  outline: none;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}

/* Hover effects */
.input-group-text:hover {
  background-color: #e9ecef;
}

.smart-search-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

### SmartSearch Service

```typescript
// Location: client/src/sm_client/app/components/smart-search/smart-search.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

export interface NlsSearchRequest {
  query: string;
  moduleType: string;
  userId: string;
  businessUnit: string;
}

export interface NlsSearchResponse {
  queryId: string;
  queryParams: any;
  message?: string;
  messageType: string;
  promptTokens?: number;
  completionTokens?: number;
  cost?: number;
  fromCache: boolean;
}

export interface NlsHistoryResponse {
  questions: Array<{
    queryId: string;
    question: string;
    timestamp: string;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class SmartSearchService {

  constructor(private angularDataService: AngularDataService) {}

  search(query: string, moduleType: string): Observable<NlsSearchResponse> {
    const userData = this.angularDataService.getUser().getUserData();
    
    const request: NlsSearchRequest = {
      query: query.trim(),
      moduleType,
      userId: userData.loginId,
      businessUnit: userData.businessUnit
    };

    return this.angularDataService.nlsSearch(request)
      .pipe(
        map(result => {
          if (result && result.body) {
            return result.body as NlsSearchResponse;
          }
          throw new Error('Invalid response from server');
        }),
        catchError(error => {
          console.error('Smart search error:', error);
          
          // Return user-friendly error response
          const errorResponse: NlsSearchResponse = {
            queryId: '',
            queryParams: null,
            message: this.getErrorMessage(error),
            messageType: 'error',
            fromCache: false
          };
          
          return of(errorResponse);
        })
      );
  }

  getRecentQueries(moduleType: string): Observable<string[]> {
    const userData = this.angularDataService.getUser().getUserData();
    
    const params = {
      userId: userData.loginId,
      moduleType: moduleType
    };

    return this.angularDataService.nlsHistory(params)
      .pipe(
        map(result => {
          if (result && result.body && result.body.questions) {
            return result.body.questions.map((item: any) => item.question);
          }
          return [];
        }),
        catchError(error => {
          console.error('Error loading recent queries:', error);
          return of([]);
        })
      );
  }

  private getErrorMessage(error: any): string {
    if (error.status === 400) {
      return 'Invalid search query. Please check your input and try again.';
    } else if (error.status === 401) {
      return 'Authentication required. Please log in and try again.';
    } else if (error.status === 403) {
      return 'You do not have permission to perform this search.';
    } else if (error.status === 429) {
      return 'Too many requests. Please wait a moment and try again.';
    } else if (error.status >= 500) {
      return 'Server error. Please try again later.';
    } else if (error.name === 'TimeoutError') {
      return 'Search timed out. Please try a simpler query.';
    } else {
      return 'Search failed. Please try again.';
    }
  }
}
```

### AngularDataService Extension

```typescript
// Location: Add to client/src/sm_client/app/common/dataservice/angularDataService.service.ts

// Add these methods to the existing AngularDataService class:

/**
 * Perform natural language search
 */
nlsSearch(request: any): Observable<any> {
  return this.doPut<any>('nls/search', request);
}

/**
 * Get NLS query history for user
 */
nlsHistory(params: any): Observable<any> {
  return this.doGet<any>('nls/history', params);
}
```

### Module Integration

```typescript
// Location: client/src/sm_client/app/components/components.module.ts

// Add SmartSearch to the components module
import { SmartSearchComponent } from './smart-search/smart-search.component';
import { SmartSearchService } from './smart-search/smart-search.service';

@NgModule({
  declarations: [
    // ... existing components
    SmartSearchComponent
  ],
  providers: [
    // ... existing providers
    SmartSearchService
  ],
  exports: [
    // ... existing exports
    SmartSearchComponent
  ]
})
export class ComponentsModule { }
```

### NC Module Integration

```html
<!-- Location: Modify client/src/sm_client/app/views/nonconformance/ncList/ncList.html -->

<!-- Add this above the existing query builder -->
<div role="tabpanel" class="tab-pane active" id="tab_identification">
    <div id="ncListNav" class="white-bk">
        <div class="row">
            <!-- NEW: Smart Search Component -->
            <div class="col-md-12 mb-3">
                <tip-smart-search 
                    [lang]="vari[0]" 
                    [moduleType]="'NC'"
                    [placeholder]="vari[0].SMART_SEARCH_PLACEHOLDER || 'Ask about nonconformances in plain English...'"
                    (searchResult)="onSmartSearchResult($event)"
                    (searchError)="onSmartSearchError($event)">
                </tip-smart-search>
            </div>
            
            <!-- Existing content continues here -->
            <div class="row margin-btn-rows" style="margin-left: 0px;margin-right: 0px">
                <!-- ... existing buttons ... -->
            </div>
            
            <div [hidden]="domain.isShopFloorNc">
                <div id="QueryParentId">
                    <!-- Existing query builder -->
                    <tip-query-builder 
                        [queryBuilderConfig]="queryArg" 
                        [lang]='vari[0]' 
                        [quickFindQuery]="domain.qfQuery"
                        (query)="queryNc($event)"
                        (clearQuery)="clearNcQuery()">
                    </tip-query-builder>
                </div>
            </div>
        </div>
    </div>
    <!-- Rest of existing content -->
</div>
```

```typescript
// Location: Add to client/src/sm_client/app/views/nonconformance/ncList/ncList.component.ts

// Add these methods to handle smart search results:

onSmartSearchResult(result: any): void {
  console.log('Smart search result:', result);
  
  // Use the existing queryNc method with the AI-generated parameters
  this.queryNc({
    params: result.params,
    querySource: result.querySource || 'NLS'
  });
  
  // Optionally show a success message
  if (result.fromCache) {
    console.log('Results loaded from cache');
  }
}

onSmartSearchError(error: string): void {
  console.error('Smart search error:', error);
  
  // Show user-friendly error message
  // You can integrate with your existing notification system
  this.showNotification(error, 'error');
}

private showNotification(message: string, type: 'success' | 'error' | 'warning' = 'info'): void {
  // Integrate with your existing notification system
  // This is a placeholder - adapt to your notification mechanism
  console.log(`${type.toUpperCase()}: ${message}`);
}
```

<function_calls>
<invoke name="TodoWrite">
<parameter name="todos">[{"id": "1", "content": "Update smart_search_implementation_guide_updated.md with pragmatic modular architecture", "status": "completed", "priority": "high"}, {"id": "2", "content": "Update smart_search_implementation_checklist.md with detailed tasks", "status": "in_progress", "priority": "high"}, {"id": "3", "content": "Add comprehensive code examples and implementation details", "status": "completed", "priority": "medium"}]