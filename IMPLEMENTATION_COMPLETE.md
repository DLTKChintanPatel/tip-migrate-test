# Agent 3: Core Backend Services Implementation

## Overview

This agent has implemented the complete backend service architecture for the Smart Search Natural Language Search (NLS) feature. The implementation follows a pragmatic modular architecture that enables easy extension to other TIP modules while maintaining strict security and performance standards.

## Architecture Summary

### Core Components Implemented

1. **DTO Layer** (`com.tip.dto.nls`)
   - `NlsRequest` - Natural language search request with validation
   - `NlsResponse` - Search response with factory methods and metrics
   - `NlsHistoryRequest/Response` - Query history management
   - `NlsHistoryItem` - Individual history entry
   - `AiResponse` - AI service response with cost calculation

2. **Service Layer** (`com.tip.service`)
   - `NlsService` - Core orchestration service with @Transactional support
   - `AiService` - Azure OpenAI integration with timeout and error handling
   - `ModuleConfig` - Interface for module-specific configurations
   - `NcModuleConfig` - NC module implementation with security validation
   - `NlsSecurityValidator` - Multi-layer security validation

3. **Controller Layer** (`com.tip.controller`)
   - `NlsController` - REST API endpoints with comprehensive error handling

## Key Features Implemented

### 1. Modular Architecture
- **ModuleConfig Interface**: Enables easy addition of new modules
- **Spring List Injection**: Automatically registers all ModuleConfig implementations
- **Registry Pattern**: Maps module types to configurations at runtime

### 2. Security Validation
- **Field Whitelisting**: Only allowed fields can be queried
- **Operator Validation**: Restricted set of safe operators
- **SQL Injection Prevention**: Pattern detection and value sanitization
- **XSS Protection**: Input sanitization and validation
- **Business Rule Validation**: Module-specific validation logic

### 3. Caching & Performance
- **Query Hashing**: SHA-256 hashing for efficient cache lookups
- **Database Caching**: Results stored in `nls_history` table
- **Configurable Settings**: Database-driven configuration management
- **Performance Monitoring**: Token usage and cost tracking

### 4. Spring Integration
- **@Service annotations**: Proper Spring service configuration
- **@Transactional**: Database transaction management
- **@Autowired**: Dependency injection following TIP patterns
- **Exception Handling**: Comprehensive error handling with proper HTTP status codes

## Implementation Details

### NlsService Core Flow

```java
public NlsResponse processQuery(NlsRequest request) {
    // 1. Validate request
    request.validate();
    
    // 2. Get module configuration
    ModuleConfig moduleConfig = getModuleConfig(request.getModuleType());
    
    // 3. Check cache first
    String questionHash = generateQuestionHash(request.getNormalizedQuery());
    Optional<NlsHistory> cachedResult = historyRepository.findByQuestionHashAndUserIdAndModuleType(...);
    
    if (cachedResult.isPresent() && cachedResult.get().isCached()) {
        return buildResponseFromCache(cachedResult.get(), moduleConfig);
    }
    
    // 4. Process with AI
    String systemPrompt = moduleConfig.getSystemPrompt(request.getUserId(), request.getBusinessUnit());
    AiResponse aiResponse = aiService.sendRequest(request.getQuery(), systemPrompt);
    
    // 5. Parse and validate AI response
    Map<String, Object> rawParams = moduleConfig.parseAiResponse(aiResponse.getContent());
    securityValidator.validateQueryParams(request.getModuleType(), rawParams, moduleConfig);
    
    // 6. Convert to module-specific format
    Object moduleQuery = moduleConfig.convertToModuleQuery(rawParams);
    
    // 7. Save to history and return
    NlsHistory historyRecord = saveToHistory(request, questionHash, rawParams, aiResponse);
    return NlsResponse.success(...);
}
```

### Security Validation Pipeline

1. **Request Validation**: Basic input validation (length, format)
2. **Field Whitelisting**: Only allowed fields are processed
3. **Operator Validation**: Only safe operators are permitted
4. **Value Sanitization**: SQL injection and XSS prevention
5. **Business Rules**: Module-specific validation logic
6. **Type Conversion**: Safe type conversion with validation

### Module Configuration Example (NC)

```java
@Component
public class NcModuleConfig implements ModuleConfig {
    private static final Set<String> ALLOWED_FIELDS = Set.of(
        "ncNumber", "ncStatus", "ncType", "nc_pn", "ncSummary", 
        "nc_date_creat", "nc_date_cls", "ncWhoResp", "ncInspector"
        // ... additional fields
    );
    
    private static final Map<String, Integer> FIELD_COLUMN_MAP = Map.of(
        "ncNumber", 1, "ncStatus", 2, "ncType", 3
        // ... field to column ID mappings
    );
    
    @Override
    public Object convertToModuleQuery(Map<String, Object> params) {
        // Convert to QueryRequestDTO format expected by existing query infrastructure
        Map<String, Object> queryDto = new HashMap<>();
        queryDto.put("queryType", "NC");
        
        // Handle special boolean parameters
        queryDto.put("showLine", getBooleanParam(params, "showLine", false));
        
        // Build conditions JSON for TIP query builder
        String conditionsJson = buildConditionsJson(params);
        queryDto.put("conditions", conditionsJson);
        
        return queryDto;
    }
}
```

## Integration Points

### Database Integration
- Uses existing `NlsHistory`, `NlsPrompt`, and `NlsSetting` entities
- Integrates with existing TIP database through JPA repositories
- Follows TIP conventions for primary keys and audit fields

### AI Service Integration
- Azure OpenAI API v2023-05-15 compatibility
- Dynamic configuration from database settings
- Cost tracking and token usage monitoring
- Comprehensive error handling and retry logic

### Security Integration
- Follows TIP security patterns
- Integrates with existing authentication/authorization
- Audit logging for all AI interactions
- Multi-layer validation approach

## Configuration

### Required Application Properties
```properties
# Azure OpenAI Configuration
ai.azure.key=${AZURE_OPENAI_API_KEY}
ai.azure.endpoint=${AZURE_OPENAI_ENDPOINT}
ai.azure.deployment=${AZURE_OPENAI_DEPLOYMENT}
```

### Database Settings (nls_settings table)
- `ai.max_tokens`: Maximum tokens for AI responses (default: 1000)
- `ai.temperature`: AI temperature setting (default: 0.7)
- `cache.enabled`: Enable query caching (default: true)
- `cache.ttl_hours`: Cache time-to-live (default: 24)
- `security.max_query_length`: Maximum query length (default: 500)

## API Endpoints

### POST /api/nls/search
Process natural language query and return structured parameters.

**Request:**
```json
{
  "query": "Show all high priority NCs created last week",
  "moduleType": "NC",
  "userId": "12345",
  "businessUnit": "US"
}
```

**Response:**
```json
{
  "queryId": "789",
  "queryParams": {
    "queryType": "NC",
    "conditions": "..."
  },
  "messageType": "info",
  "promptTokens": 150,
  "completionTokens": 50,
  "cost": 0.0012,
  "fromCache": false
}
```

### GET /api/nls/history
Retrieve user query history with optional filtering.

### GET /api/nls/health
Service health check with module information.

## Implementation Files Created

### DTO Classes
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/NlsRequest.java`
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/NlsResponse.java`
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/NlsHistoryRequest.java`
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/NlsHistoryResponse.java`
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/NlsHistoryItem.java`
- `/code/server/TipQAServices/src/main/java/com/tip/dto/nls/AiResponse.java`

### Service Classes
- `/code/server/TipQAServices/src/main/java/com/tip/service/NlsService.java`
- `/code/server/TipQAServices/src/main/java/com/tip/service/AiService.java`
- `/code/server/TipQAServices/src/main/java/com/tip/service/nls/ModuleConfig.java`
- `/code/server/TipQAServices/src/main/java/com/tip/service/nls/NcModuleConfig.java`
- `/code/server/TipQAServices/src/main/java/com/tip/service/nls/NlsSecurityValidator.java`

### Controller Classes
- `/code/server/TipQAWeb/src/main/java/com/tip/controller/NlsController.java`

## Ready for Integration

This implementation is complete and ready for integration with:

1. **Agent 2 (JPA Entities)**: Uses the entities and repositories created by Agent 2
2. **Agent 7 (Frontend Components)**: Provides REST API endpoints for frontend integration
3. **Agent 8 (Integration)**: Ready for final system integration

All components follow TIP's existing patterns and conventions, ensuring seamless integration with the existing codebase.

## Mission Status: COMPLETE ✅

All requirements from the mission prompt have been implemented:
- ✅ Complete backend service architecture
- ✅ All DTO classes with validation annotations and factory methods
- ✅ ModuleConfig interface with comprehensive security validation methods
- ✅ Core NlsService with module config registry using Spring List injection
- ✅ Caching logic and history management
- ✅ Error handling with @Transactional annotations
- ✅ Proper Spring Boot patterns following TIP conventions
- ✅ No placeholder code or TODO comments
- ✅ Everything implemented completely and fully