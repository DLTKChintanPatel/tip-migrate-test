# NLS JPA Entity and Repository Implementation

## Overview

This package contains the complete JPA entity and repository implementation for the Natural Language Search (NLS) feature in the TIP application. The implementation provides JPA entities with proper SQL Server column mappings, lifecycle hooks, validation annotations, and repository interfaces with custom query methods, caching support, and module fallback functionality.

## Architecture

### Entity Classes

#### NlsPrompt Entity
- **Purpose**: Stores AI system prompts for different TIP modules
- **Table**: `NLS_PROMPTS`
- **Key Features**:
  - Module type validation with constraints
  - Lifecycle hooks for automatic timestamp management
  - Text truncation utilities for display
  - Active/inactive status management
  - Module type description mapping

#### NlsHistory Entity  
- **Purpose**: Stores user query history and AI interaction details
- **Table**: `NLS_HISTORY`
- **Key Features**:
  - JSON parameter handling with Jackson integration
  - Automatic question hash generation for caching
  - AI cost and token usage tracking
  - Query result caching support
  - User activity and performance metrics

#### NlsSetting Entity
- **Purpose**: Stores configuration settings with module fallback support
- **Table**: `NLS_SETTINGS`
- **Key Features**:
  - Global and module-specific configuration
  - Type-safe value conversion (String, Integer, Boolean, Double, Long)
  - Sensitive setting detection and masking
  - Configuration inheritance and fallback logic
  - Setting validation and type detection

### Repository Interfaces

#### NlsPromptRepository
- **Purpose**: Data access for AI system prompts
- **Key Methods**:
  - `findActivePromptByModule()` - Get current active prompt for a module
  - `deactivateOtherPromptsForModule()` - Ensure only one active prompt per module
  - `searchPromptsByContent()` - Full-text search in prompt content
  - `getPromptStatsByModule()` - Administrative statistics
  - `findPromptsWithTemplateVariables()` - Template maintenance

#### NlsHistoryRepository
- **Purpose**: Data access for query history and caching
- **Key Methods**:
  - `findByQuestionHashAndUserIdAndModuleType()` - Core caching mechanism
  - `countUserQueriesSince()` - Rate limiting support
  - `getUsageStatistics()` - Cost tracking and analytics
  - `findPopularQuestions()` - Query pattern analysis
  - `getCacheHitRateStats()` - Performance monitoring

#### NlsSettingRepository
- **Purpose**: Data access for configuration with module fallback
- **Key Methods**:
  - `findSetting()` - Module fallback configuration lookup
  - `getEffectiveConfigurationForModule()` - Complete module configuration
  - `getIntegerSetting()`, `getBooleanSetting()`, etc. - Type-safe getters
  - `findSensitiveSettings()` - Security management
  - `getConfigurationSummary()` - Administrative overview

## Design Patterns

### TIP Convention Compliance
- **Dual Primary Keys**: Each entity has both auto-increment ID and business PK following TIP patterns
- **Lombok Integration**: Uses `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor` for clean code
- **Validation Annotations**: Comprehensive Jakarta validation with custom constraints
- **Lifecycle Hooks**: `@PrePersist`, `@PreUpdate` for automatic timestamp management
- **Naming Conventions**: Follows TIP database and Java naming standards

### JPA Best Practices
- **Proper Annotations**: `@Entity`, `@Table`, `@Column` with SQL Server specifics
- **Type Safety**: Correct mapping for SQL Server data types (NVARCHAR(MAX), BIGINT, etc.)
- **Index Optimization**: Repository queries designed to use database indexes effectively
- **Lazy Loading**: LOB fields properly configured for performance
- **Transaction Support**: Repository methods designed for proper transaction boundaries

### Business Logic Integration
- **Module Fallback**: Settings automatically fall back from module-specific to global
- **Caching Support**: History repository provides comprehensive query caching
- **Rate Limiting**: Built-in user query counting for rate limit enforcement
- **Security**: Sensitive setting detection and value masking
- **Audit Trail**: Comprehensive logging of user activities and AI interactions

## Key Features

### 1. Configuration Management
```java
// Module-specific setting with global fallback
Optional<NlsSetting> setting = settingRepository.findSetting("ai.max_tokens", "NC");

// Type-safe value retrieval with defaults
Integer maxTokens = settingRepository.getIntegerSetting("ai.max_tokens", "NC", 1000);
Boolean enabled = settingRepository.getBooleanSetting("cache.enabled", "NC", true);
```

### 2. Query Caching
```java
// Check if query is already cached
boolean cached = historyRepository.isQueryCached(questionHash, userId, moduleType);

// Get cached result
Optional<NlsHistory> result = historyRepository
    .findByQuestionHashAndUserIdAndModuleType(questionHash, userId, moduleType);
```

### 3. Rate Limiting
```java
// Check user query count for rate limiting
long queryCount = historyRepository.getUserQueryCount(userId, 1); // Last hour

// Detailed query counting
long count = historyRepository.countUserQueriesSince(userId, LocalDateTime.now().minusHours(1));
```

### 4. AI Cost Tracking
```java
// Track AI usage and costs
List<Object[]> stats = historyRepository.getUsageStatistics(userId, moduleType, since);
BigDecimal totalCost = historyRepository.getTotalCostForUser(userId, since);
```

### 5. JSON Parameter Handling
```java
// Store query parameters as JSON
Map<String, Object> params = Map.of("ncStatus", "NEW", "priority", "HIGH");
history.setQueryParamsFromMap(params);

// Retrieve parameters as Map
Map<String, Object> retrievedParams = history.getQueryParamsAsMap();
```

## Database Schema Compatibility

The entities are designed to work with the database schema created by Agent 1:

### Table Structure
```sql
-- NLS_PROMPTS table with identity and business PK
CREATE TABLE [dbo].[NLS_PROMPTS] (
    [PROMPT_ID] BIGINT IDENTITY(1,1) NOT NULL,           -- Auto-increment PK
    [MODULE_TYPE] VARCHAR(10) NOT NULL,                   -- Module identifier
    [PROMPT_TEXT] NVARCHAR(MAX) NOT NULL,                -- AI prompt content
    [IS_ACTIVE] BIT DEFAULT 1 NOT NULL,                  -- Active status
    [CREATED_AT] DATETIME2 DEFAULT GETDATE() NOT NULL,   -- Creation timestamp
    [CREATED_BY] BIGINT NULL,                            -- Creator user ID
    [MODIFIED_AT] DATETIME2 NULL,                        -- Last modified
    [MODIFIED_BY] BIGINT NULL,                           -- Last modifier
    [NLS_PROMPTS_PK] BIGINT NOT NULL,                    -- Business PK
    -- Constraints and indexes...
);
```

### Index Optimization
The entities and repositories are designed to efficiently use the database indexes:
- `IDX_NLS_PROMPTS_MODULE_ACTIVE` for finding active prompts
- `IDX_NLS_HISTORY_USER_HASH_MODULE` for cache lookups  
- `IDX_NLS_SETTINGS_NAME` for configuration queries

## Validation and Security

### Input Validation
- **Field Length Limits**: All string fields have appropriate length constraints
- **Required Field Validation**: `@NotNull` and `@NotBlank` annotations
- **Business Rule Validation**: Custom validation for module types and statuses
- **Type Conversion Safety**: Null-safe type conversion methods

### Security Features
- **Sensitive Data Detection**: Automatic detection of password/key settings
- **Value Masking**: Sensitive values are masked in display methods
- **SQL Injection Prevention**: Parameterized queries and input sanitization
- **Field Whitelisting**: Only approved fields and operators allowed

### Error Handling
- **Graceful Degradation**: Methods return Optional or default values
- **Logging Integration**: SLF4J logging for troubleshooting
- **Exception Safety**: Proper exception handling in JSON operations
- **Validation Messages**: Clear, actionable validation error messages

## Testing

### Unit Tests
- **Entity Tests**: Comprehensive testing of entity business logic
- **Repository Tests**: Full repository functionality testing
- **Validation Tests**: Input validation and constraint testing
- **Type Conversion Tests**: Safe type conversion testing

### Integration Tests
- **Database Integration**: Tests with actual database operations
- **Transaction Testing**: Multi-entity transaction scenarios
- **Performance Testing**: Query performance and optimization
- **Caching Tests**: Cache hit/miss scenarios

## Performance Considerations

### Query Optimization
- **Index Usage**: Queries designed to use database indexes effectively
- **Pagination Support**: Page-based queries for large result sets
- **Selective Loading**: Only load required fields and relationships
- **Batch Operations**: Support for bulk insert/update operations

### Memory Management
- **LOB Handling**: Efficient handling of large text fields
- **Result Set Limiting**: Built-in limits to prevent memory issues
- **Lazy Loading**: Deferred loading of expensive operations
- **Cache-Friendly**: Designed to work well with JPA second-level cache

### Monitoring and Metrics
- **Usage Statistics**: Built-in methods for usage tracking
- **Performance Metrics**: Query performance and token usage tracking
- **Cost Analysis**: AI service cost tracking and reporting
- **Audit Logging**: Comprehensive activity logging

## Integration Points

### Spring Boot Integration
- **Auto Configuration**: Designed for Spring Boot auto-configuration
- **Component Scanning**: Proper annotations for component discovery
- **Transaction Management**: Integration with Spring transaction management
- **Property Binding**: Support for Spring configuration properties

### TIP Application Integration
- **Naming Conventions**: Follows TIP naming and packaging conventions
- **Security Integration**: Compatible with TIP security framework
- **Audit Integration**: Uses TIP audit and logging patterns
- **Business Rule Compliance**: Follows TIP business rule patterns

### External Service Integration
- **AI Service Support**: Designed to track AI service interactions
- **Monitoring Integration**: Compatible with application monitoring tools
- **Caching Integration**: Works with Redis or other cache providers
- **Message Queue Integration**: Event publishing for async processing

## Deployment and Maintenance

### Database Migration
- **Schema Compatibility**: Compatible with Agent 1 database schema
- **Data Migration**: Support for migrating existing data
- **Version Management**: Flyway/Liquibase compatible
- **Rollback Support**: Safe rollback procedures

### Configuration Management
- **Environment Profiles**: Support for dev/staging/production configurations
- **Property Externalization**: Externalized configuration properties
- **Hot Reloading**: Support for configuration updates without restart
- **Validation**: Configuration validation on startup

### Monitoring and Troubleshooting
- **Health Checks**: Built-in health check support
- **Metrics Export**: JMX and Micrometer metrics
- **Log Correlation**: Structured logging with correlation IDs
- **Debug Support**: Debug-friendly toString methods and logging

## Future Extensibility

### Module Expansion
- **New Modules**: Easy addition of new TIP modules
- **Custom Fields**: Support for module-specific custom fields
- **Business Rules**: Module-specific business rule validation
- **Workflow Integration**: Support for module-specific workflows

### Feature Enhancement
- **Advanced Caching**: Multi-level caching strategies
- **Analytics**: Enhanced analytics and reporting
- **Machine Learning**: ML model integration for query optimization
- **Real-time Updates**: WebSocket support for real-time updates

### API Evolution
- **Version Management**: API versioning support
- **Backward Compatibility**: Maintain compatibility with existing integrations
- **Feature Flags**: Support for feature toggling
- **A/B Testing**: Support for configuration-based A/B testing

## Best Practices

### Development Guidelines
1. **Always use repository methods with fallback defaults**
2. **Validate input parameters before database operations**
3. **Use type-safe getters for configuration values**
4. **Implement proper error handling and logging**
5. **Follow TIP naming and coding conventions**

### Performance Guidelines
1. **Use pagination for large result sets**
2. **Leverage database indexes in custom queries**
3. **Cache frequently accessed configuration**
4. **Monitor query performance and optimize as needed**
5. **Use batch operations for bulk data processing**

### Security Guidelines
1. **Never log sensitive configuration values**
2. **Use parameterized queries to prevent SQL injection**
3. **Validate all user inputs before processing**
4. **Implement proper access controls and audit logging**
5. **Regularly review and update security configurations**

This implementation provides a robust, scalable, and maintainable foundation for the NLS feature in the TIP application, following enterprise-grade development practices and TIP-specific conventions.