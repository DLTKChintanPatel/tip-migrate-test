# Smart Search Implementation - Claude CLI Prompts

This file contains detailed prompts for implementing the Smart Search feature using Claude CLI. Follow these prompts in order to ensure efficient and consistent implementation.

## 📋 **Before You Start**

### Essential Context Prompt
```
I'm implementing a Natural Language Search feature for the TIP application using a pragmatic modular architecture. 

Key Context:
- TIP is a Java Spring Boot backend with Angular frontend
- We're adding smart search to NC (Nonconformance) module first
- Architecture uses ModuleConfig interface for extensibility
- Frontend has reusable SmartSearchComponent
- Backend uses Azure OpenAI for natural language processing
- Database: SQL Server with existing NONCONFORM table structure
- Security: Multi-layer validation with SQL injection prevention

Reference these files for implementation details:
- smart_search_implementation_guide_updated.md
- smart_search_implementation_checklist.md

Please confirm you understand this context before we proceed with implementation.
```

---

## 🗄️ **Phase 1: Database and Infrastructure**

### Phase 1A: Database Schema Creation

**Prompt for Migration Script Creation:**
```
Create the database migration script for Smart Search feature:

Task: Create server/TipQAServices/src/main/resources/db/migration/V1__Create_NLS_Tables.sql

Requirements:
1. Create nls_prompts table with:
   - IDENTITY primary key, module_type constraint, prompt_text as NVARCHAR(MAX)
   - Check constraint for valid module types (NC, IP, DM, CA, AM, CM, RM, SM, GT, TM, RI, WI, SPC, SFE, TC, CH, FAI)
   - Proper indexes for performance

2. Create nls_history table with:
   - User query tracking, question hash for caching, JSON query_params
   - Cost tracking fields (prompt_tokens, completion_tokens, cost)
   - Proper indexes for user_id, module_type, question_hash

3. Create nls_settings table with:
   - Global and module-specific configuration
   - Unique constraint on name+module_type combination

4. Insert default NC system prompt (use the one from implementation guide)
5. Insert default global settings (ai.max_tokens, ai.temperature, etc.)

Use SQL Server syntax and follow existing TIP database conventions.
```

**Prompt for Testing Database Setup:**
```
Create SQL scripts to test the database migration:

Task: Create test scripts to validate the NLS database setup

Requirements:
1. Test script that verifies all tables were created correctly
2. Test script that validates all indexes exist
3. Test script that checks constraints work properly
4. Test script that validates the default data was inserted
5. Test script for basic CRUD operations on all tables

Include sample INSERT statements to verify the schema works as expected.
```

### Phase 1B: Entity and Repository Layer

**Prompt for JPA Entities:**
```
Create the JPA entity classes for Smart Search:

Task: Create entity classes in server/TipQADataModel/src/main/java/com/tip/entity/

Requirements:
1. NlsPrompt.java with:
   - Proper JPA annotations for SQL Server
   - Lifecycle hooks for created_at/modified_at
   - Validation annotations
   - Lombok @Data annotation

2. NlsHistory.java with:
   - JSON handling for query_params field
   - Automatic timestamp generation
   - Proper field mappings for all columns

3. NlsSetting.java with:
   - Support for both global and module-specific settings
   - Automatic timestamp updates

Follow existing TIP entity patterns and use proper column definitions for SQL Server.
```

**Prompt for Repository Interfaces:**
```
Create JPA repository interfaces for Smart Search:

Task: Create repository interfaces in server/TipQAServices/src/main/java/com/tip/repository/

Requirements:
1. NlsPromptRepository.java with:
   - Method to find active prompt by module type
   - Method to find all active prompts
   - Custom query methods using @Query annotation

2. NlsHistoryRepository.java with:
   - Method to find cached query by hash, user, and module
   - Method to get user history with pagination
   - Method to count user queries for rate limiting

3. NlsSettingRepository.java with:
   - Method to find setting with module fallback to global
   - Methods for module-specific and global settings
   - Default implementation for smart setting lookup

Include proper error handling and follow Spring Data JPA best practices.
```

---

## ⚙️ **Phase 2: Backend Service Layer**

### Phase 2A: Core Service Architecture

**Prompt for DTO Classes:**
```
Create DTO classes for Smart Search API:

Task: Create DTO classes in server/TipQAServices/src/main/java/com/tip/dto/nls/

Requirements:
1. NlsRequest.java with:
   - Validation annotations (@NotBlank, @Size)
   - Custom validate() method
   - Proper field constraints

2. NlsResponse.java with:
   - Static factory methods (success, cached, error)
   - All response fields including AI cost metrics
   - Proper Jackson annotations

3. History-related DTOs:
   - NlsHistoryRequest, NlsHistoryResponse, NlsHistoryItem
   - Proper date handling with LocalDateTime

4. AiResponse.java with:
   - Cost calculation method
   - Token usage tracking
   - Error handling fields

Follow TIP's existing DTO patterns and include comprehensive validation.
```

**Prompt for ModuleConfig Interface:**
```
Create the ModuleConfig interface for extensibility:

Task: Create server/TipQAServices/src/main/java/com/tip/service/nls/ModuleConfig.java

Requirements:
1. Core interface methods:
   - getModuleType() returning String identifier
   - getSystemPrompt(userId, businessUnit) with user context
   - parseAiResponse(aiResponse) with JSON parsing
   - convertToModuleQuery(params) returning module-specific query object

2. Security validation methods:
   - getAllowedFields() returning Set<String>
   - getAllowedOperators() returning Set<String>
   - validateBusinessRules(params) with default implementation

3. Comprehensive JavaDoc documentation
4. Exception handling specifications
5. Generic return types where appropriate

This interface must support easy extension to other TIP modules.
```

**Prompt for Core NlsService:**
```
Create the core NlsService implementation:

Task: Create server/TipQAServices/src/main/java/com/tip/service/NlsService.java

Requirements:
1. Spring service with proper dependency injection:
   - AiService, repositories, security validator
   - ModuleConfig registry using List<ModuleConfig> injection
   - Proper @Transactional annotations

2. Main method processQuery(NlsRequest) with:
   - Module config lookup and validation
   - Cache checking using question hash
   - AI service integration with error handling
   - Security validation pipeline
   - Query parameter conversion
   - History saving with cost tracking

3. getUserHistory() method with pagination
4. Comprehensive error handling and logging
5. Performance optimization with caching

Include proper Spring Boot patterns and comprehensive error scenarios.
```

### Phase 2B: AI Service Integration

**Prompt for AiService Implementation:**
```
Create Azure OpenAI integration service:

Task: Create server/TipQAServices/src/main/java/com/tip/service/AiService.java

Requirements:
1. Spring service with Azure OpenAI configuration:
   - @Value injection for API key, endpoint, deployment
   - RestTemplate with proper timeout configuration
   - HttpComponentsClientHttpRequestFactory setup

2. sendRequest(userQuery, systemPrompt) method with:
   - Proper Azure OpenAI API v2023-05-15 format
   - Dynamic settings from database (max_tokens, temperature)
   - Comprehensive error handling for HTTP errors
   - Response parsing with token usage extraction
   - Cost calculation integration

3. Exception handling for:
   - Connection timeouts and network errors
   - Azure OpenAI service errors (4xx, 5xx)
   - Response parsing failures
   - Rate limiting scenarios

4. Logging for debugging and monitoring
5. Configuration validation on startup

Follow Azure OpenAI best practices and include retry logic for transient failures.
```

**Prompt for Custom Exception Classes:**
```
Create custom exception classes for error handling:

Task: Create exception classes for proper error propagation

Requirements:
1. AiServiceException for Azure OpenAI errors
2. NlsProcessingException for general processing errors  
3. ParseException for AI response parsing errors
4. SecurityValidationException for security validation failures

Each exception should:
- Extend appropriate base exception
- Include detailed error messages
- Support chained exceptions
- Include error codes where appropriate
- Follow Java exception best practices

Also create a centralized error response formatter for consistent API responses.
```

### Phase 2C: NC Module Implementation

**Prompt for NcModuleConfig Implementation:**
```
Create the NC module configuration implementation:

Task: Create server/TipQAServices/src/main/java/com/tip/service/nls/NcModuleConfig.java

Requirements:
1. @Component implementation of ModuleConfig interface for NC module

2. Static configuration maps:
   - ALLOWED_FIELDS with all NC searchable fields
   - ALLOWED_OPERATORS with security-validated operators
   - FIELD_COLUMN_MAP matching TIP's query builder column IDs
   - OPERATOR_MAP matching TIP's query builder operation IDs

3. Core method implementations:
   - getSystemPrompt() with database lookup and template variable replacement
   - parseAiResponse() with JSON cleanup and validation
   - convertToModuleQuery() returning QueryRequestDTO
   - Business rule validation for NC-specific constraints

4. Security features:
   - Field validation against whitelist
   - Operator validation and sanitization
   - Date field validation with proper formats
   - Status field validation against valid NC statuses

5. JSON conditions building that matches existing query-builder format

This must integrate seamlessly with existing NC module query infrastructure.
```

**Prompt for Security Validator:**
```
Create comprehensive security validation service:

Task: Create server/TipQAServices/src/main/java/com/tip/service/nls/NlsSecurityValidator.java

Requirements:
1. @Component for validating AI-generated query parameters

2. Core validation methods:
   - validateQueryParams(moduleType, params) - main validation entry point
   - validateFields(fields, allowedFields) - field whitelist validation
   - validateOperators(params, allowedOperators) - operator validation
   - sanitizeValues(params) - value sanitization and SQL injection prevention

3. Security features:
   - SQL injection pattern detection with regex patterns
   - XSS prevention for string values
   - Type conversion validation
   - Business rule enforcement per module

4. Audit logging:
   - Log all security validation events
   - Track failed validation attempts
   - Performance monitoring
   - Alert generation for suspicious patterns

5. Configuration-driven security rules
6. Integration with existing TIP security framework

Include comprehensive test cases for all security scenarios.
```

### Phase 2D: REST API Layer

**Prompt for NlsController:**
```
Create REST controller for Smart Search API:

Task: Create server/TipQAWeb/src/main/java/com/tip/controller/NlsController.java

Requirements:
1. @RestController with proper annotations:
   - @RequestMapping("/api/nls")
   - @CrossOrigin for frontend integration
   - @Slf4j for logging

2. API endpoints:
   - POST /search - main search endpoint with comprehensive error handling
   - GET /history - user query history with pagination
   - GET /health - service health check for monitoring

3. Request/response handling:
   - Proper @RequestBody and @RequestParam usage
   - Input validation with detailed error messages
   - Response formatting with consistent structure
   - HTTP status code management

4. Error handling:
   - Try-catch blocks for all exception types
   - User-friendly error messages
   - Proper HTTP status codes (400, 401, 403, 429, 500)
   - Security error handling without information leakage

5. Logging and monitoring:
   - Request/response logging
   - Performance metrics
   - Error tracking
   - User activity monitoring

Follow TIP's existing REST API patterns and security requirements.
```

---

## 🖥️ **Phase 3: Frontend Implementation**

### Phase 3A: SmartSearch Component

**Prompt for Angular Component Class:**
```
Create the reusable SmartSearch Angular component:

Task: Create client/src/sm_client/app/components/smart-search/smart-search.component.ts

Requirements:
1. Angular component with proper decorators and lifecycle hooks:
   - @Input properties: moduleType, lang, placeholder, exampleQueries
   - @Output events: searchResult, searchError
   - OnInit implementation for initialization

2. Component properties and state:
   - searchQuery string with validation
   - isSearching boolean for loading states
   - recentQueries array with management
   - showHistory/showExamples toggles

3. Core methods:
   - performSearch() with validation and error handling
   - selectQuery() for quick query selection
   - toggleHistory()/toggleExamples() for UI state
   - onKeyPress() for keyboard shortcuts (Enter, Escape)

4. Helper methods:
   - loadRecentQueries() with caching
   - addToRecentQueries() with deduplication
   - setDefaultExamples() with module-specific examples
   - searchPlaceholder getter with dynamic text

5. Integration features:
   - SmartSearchService dependency injection
   - Error handling with user feedback
   - Loading states and UI responsiveness

Follow Angular best practices and TIP's existing component patterns.
```

**Prompt for HTML Template:**
```
Create the SmartSearch HTML template:

Task: Create client/src/sm_client/app/components/smart-search/smart-search.html

Requirements:
1. Main search interface:
   - Input group with search icon and multiple action buttons
   - Search input with placeholder, validation, and keyboard handling
   - Search button with loading spinner
   - History, examples, and clear buttons

2. Dropdown interfaces:
   - Example queries dropdown with clickable samples
   - Recent queries dropdown with history management
   - Proper card layout with headers and close buttons

3. User experience features:
   - Character counter for long queries
   - Loading states and disabled states
   - Responsive design for mobile devices
   - Accessibility features (ARIA labels, keyboard navigation)

4. Visual feedback:
   - Quick tips section with usage hints
   - Button states (active, disabled, hover)
   - Loading animations
   - Error state indicators

5. Bootstrap integration:
   - Use existing TIP Bootstrap classes
   - Proper responsive grid system
   - Consistent styling with TIP design system

Ensure the interface is intuitive and matches TIP's visual design language.
```

**Prompt for CSS Styles:**
```
Create comprehensive CSS styles for SmartSearch:

Task: Create client/src/sm_client/app/components/smart-search/smart-search.css

Requirements:
1. Main component styling:
   - Modern input group with shadows and borders
   - Proper spacing and padding
   - Focus states with blue accent colors
   - Disabled states with reduced opacity

2. Dropdown styling:
   - Proper z-index for overlay positioning
   - Card shadows and borders
   - Hover effects for interactive elements
   - Smooth transitions and animations

3. Responsive design:
   - Mobile breakpoints for smaller screens
   - Adaptive button sizes and spacing
   - Proper text wrapping and overflow handling
   - Touch-friendly interactive elements

4. Interactive states:
   - Hover effects for buttons and links
   - Active states for toggle buttons
   - Loading spinner animations
   - Keyboard focus indicators

5. Accessibility features:
   - High contrast for readability
   - Proper focus management
   - Screen reader compatibility
   - Keyboard navigation support

Follow TIP's existing CSS patterns and Bootstrap integration.
```

### Phase 3B: SmartSearch Service

**Prompt for TypeScript Service:**
```
Create the SmartSearchService for API communication:

Task: Create client/src/sm_client/app/components/smart-search/smart-search.service.ts

Requirements:
1. Injectable Angular service with proper decorators:
   - @Injectable with providedIn: 'root'
   - AngularDataService dependency injection
   - RxJS imports for reactive programming

2. TypeScript interfaces:
   - NlsSearchRequest with proper typing
   - NlsSearchResponse with all response fields
   - NlsHistoryResponse with question arrays
   - Proper generic typing where applicable

3. Core service methods:
   - search(query, moduleType) with error handling
   - getRecentQueries(moduleType) with caching
   - Proper Observable handling with map/catchError operators

4. Error handling:
   - HTTP status code mapping to user messages
   - Network error handling
   - Timeout error handling
   - User-friendly error message generation

5. Integration features:
   - User context injection from existing auth
   - Request/response transformation
   - Caching strategy implementation
   - Performance optimization

Follow Angular service patterns and TIP's existing data service architecture.
```

**Prompt for AngularDataService Extension:**
```
Extend the existing AngularDataService for NLS endpoints:

Task: Add methods to client/src/sm_client/app/common/dataservice/angularDataService.service.ts

Requirements:
1. Add nlsSearch(request) method:
   - Use doPut() for POST-like behavior with body
   - Proper request/response typing
   - Error handling integration

2. Add nlsHistory(params) method:
   - Use doGet() for parameter-based requests
   - Proper query parameter handling
   - Response transformation

3. Integration considerations:
   - Follow existing service method patterns
   - Use existing error handling mechanisms
   - Maintain compatibility with current architecture
   - Proper TypeScript typing

4. Documentation:
   - JSDoc comments for both methods
   - Parameter descriptions
   - Return type documentation
   - Usage examples

Ensure seamless integration with existing TIP data service patterns.
```

### Phase 3C: Module Integration

**Prompt for Components Module Update:**
```
Update the ComponentsModule to include SmartSearch:

Task: Modify client/src/sm_client/app/components/components.module.ts

Requirements:
1. Import declarations:
   - Add SmartSearchComponent import
   - Add SmartSearchService import

2. Module configuration:
   - Add SmartSearchComponent to declarations array
   - Add SmartSearchService to providers array
   - Add SmartSearchComponent to exports array

3. Dependency management:
   - Ensure all required dependencies are included
   - Verify no circular dependencies
   - Check for proper module organization

Follow Angular module best practices and TIP's existing module structure.
```

**Prompt for NC Module Integration:**
```
Integrate SmartSearch with the NC module:

Task: Modify NC module files for SmartSearch integration

Requirements:
1. Update ncList.html:
   - Add tip-smart-search component above existing query builder
   - Proper Bootstrap grid integration
   - Event binding for searchResult and searchError
   - Conditional display based on user permissions

2. Update ncList.component.ts:
   - Add onSmartSearchResult(result) method
   - Add onSmartSearchError(error) method  
   - Add showNotification(message, type) method
   - Integration with existing queryNc() method

3. Event handling:
   - Pass AI-generated parameters to existing query flow
   - Maintain compatibility with existing functionality
   - Proper error handling and user feedback
   - Loading state management

4. Testing integration:
   - Verify existing functionality still works
   - Test smart search integration
   - Check error scenarios
   - Validate user experience flow

Ensure seamless integration without breaking existing NC module functionality.
```

---

## 🧪 **Phase 4: Testing and Validation**

### Phase 4A: Backend Testing

**Prompt for Service Unit Tests:**
```
Create comprehensive unit tests for backend services:

Task: Create unit tests for all NLS backend services

Requirements:
1. NlsService unit tests:
   - Mock all dependencies (AiService, repositories, validator)
   - Test processQuery() with various scenarios
   - Test caching logic and history management
   - Test error handling and exception propagation

2. AiService unit tests:
   - Mock Azure OpenAI HTTP responses
   - Test successful response parsing
   - Test error scenarios (network, API errors, timeouts)
   - Test cost calculation logic

3. NcModuleConfig unit tests:
   - Test AI response parsing with various JSON formats
   - Test query parameter conversion
   - Test security validation
   - Test business rule validation

4. Repository tests:
   - Use @DataJpaTest for repository testing
   - Test custom query methods
   - Test entity lifecycle hooks
   - Test constraint validation

Use JUnit 5, Mockito, and Spring Boot test annotations.
```

**Prompt for Integration Tests:**
```
Create integration tests for complete API workflows:

Task: Create integration tests for NLS API endpoints

Requirements:
1. @SpringBootTest integration tests:
   - Test complete request/response flow
   - Test database integration
   - Test transaction management
   - Test security integration

2. API endpoint tests:
   - Test POST /api/nls/search with various inputs
   - Test GET /api/nls/history with pagination
   - Test error scenarios and status codes
   - Test authentication and authorization

3. Database integration tests:
   - Test entity relationships
   - Test query performance
   - Test transaction rollback scenarios
   - Test data consistency

4. Security tests:
   - Test SQL injection prevention
   - Test field validation
   - Test operator validation  
   - Test authentication bypass attempts

Use TestContainers for database testing and MockWebServer for external API mocking.
```

**Prompt for Security Testing:**
```
Create comprehensive security tests:

Task: Create security validation tests for NLS feature

Requirements:
1. SQL injection tests:
   - Test various injection patterns in natural language queries
   - Test field value injection attempts
   - Test operator manipulation attempts
   - Verify all attempts are blocked and logged

2. Prompt injection tests:
   - Test attempts to manipulate AI system prompts
   - Test instruction override attempts
   - Test output format manipulation
   - Verify AI responses stay within expected format

3. Authorization tests:
   - Test unauthorized access attempts
   - Test cross-user data access
   - Test module access restrictions
   - Test rate limiting enforcement

4. Input validation tests:
   - Test maximum query length enforcement
   - Test invalid character handling
   - Test malformed request handling
   - Test boundary condition testing

Include automated security scanning and vulnerability assessment.
```

### Phase 4B: Frontend Testing

**Prompt for Component Unit Tests:**
```
Create unit tests for SmartSearch component:

Task: Create comprehensive unit tests for Angular components

Requirements:
1. SmartSearchComponent tests:
   - Test component initialization
   - Test user input handling
   - Test search execution flow
   - Test error handling and display
   - Test keyboard shortcuts
   - Test responsive behavior

2. SmartSearchService tests:
   - Mock AngularDataService dependency
   - Test API call construction
   - Test response transformation
   - Test error handling and mapping
   - Test caching behavior

3. Integration tests:
   - Test component-service integration
   - Test event emission and handling
   - Test UI state management
   - Test accessibility features

4. User interaction tests:
   - Test clicking behaviors
   - Test keyboard navigation
   - Test form validation
   - Test loading states

Use Jasmine, Karma, and Angular testing utilities.
```

**Prompt for E2E Testing:**
```
Create end-to-end tests for complete user workflows:

Task: Create E2E tests for SmartSearch functionality

Requirements:
1. User workflow tests:
   - Test complete search flow from input to results
   - Test history functionality
   - Test example query usage
   - Test error scenarios with user feedback

2. Integration tests:
   - Test NC module integration
   - Test existing functionality compatibility
   - Test cross-browser compatibility
   - Test mobile responsiveness

3. Performance tests:
   - Test response times under load
   - Test UI responsiveness during searches
   - Test memory usage and cleanup
   - Test bundle size impact

4. Accessibility tests:
   - Test keyboard navigation
   - Test screen reader compatibility
   - Test high contrast mode
   - Test WCAG compliance

Use Protractor or Cypress for E2E testing framework.
```

---

## 🚀 **Phase 5: Configuration and Deployment**

### Phase 5A: Environment Configuration

**Prompt for Application Properties:**
```
Create environment-specific configuration files:

Task: Create application properties for all environments

Requirements:
1. Development configuration:
   - Local database connection
   - Development Azure OpenAI endpoint
   - Debug logging levels
   - Development-specific settings

2. Staging configuration:
   - Staging database connection
   - Staging Azure OpenAI endpoint
   - Appropriate logging levels
   - Performance monitoring settings

3. Production configuration:
   - Production database connection
   - Production Azure OpenAI endpoint
   - Production logging levels
   - Security hardening settings

4. Configuration validation:
   - @ConfigurationProperties classes
   - Validation annotations
   - Startup validation
   - Configuration documentation

Include proper secret management and environment variable usage.
```

**Prompt for Security Configuration:**
```
Configure security settings for production deployment:

Task: Create production-ready security configuration

Requirements:
1. API security:
   - Rate limiting configuration
   - CORS policy setup
   - Authentication integration
   - Authorization rules

2. Database security:
   - Connection pool configuration
   - Query timeout settings
   - Transaction isolation levels
   - Connection encryption

3. External service security:
   - Azure OpenAI API key rotation
   - Certificate validation
   - Network security settings
   - Audit logging configuration

4. Application security:
   - Input validation rules
   - Output encoding settings
   - Session management
   - Error handling policies

Follow enterprise security best practices and compliance requirements.
```

### Phase 5B: Documentation

**Prompt for API Documentation:**
```
Create comprehensive API documentation:

Task: Create detailed API documentation for Smart Search

Requirements:
1. OpenAPI/Swagger documentation:
   - Complete endpoint specifications
   - Request/response schemas
   - Error response definitions
   - Authentication requirements

2. Developer guide:
   - Integration instructions
   - Code examples for each endpoint
   - Error handling guidelines
   - Best practices and limitations

3. Configuration guide:
   - Environment setup instructions
   - Configuration parameter explanations
   - Troubleshooting common issues
   - Performance tuning guidelines

4. Security documentation:
   - Security model explanation
   - Validation rules documentation
   - Audit logging format
   - Incident response procedures

Include interactive examples and testing tools.
```

**Prompt for User Documentation:**
```
Create end-user documentation and training materials:

Task: Create user-friendly documentation for Smart Search

Requirements:
1. User guide:
   - Feature overview and benefits
   - Step-by-step usage instructions
   - Example queries for different scenarios
   - Tips and best practices

2. FAQ section:
   - Common questions and answers
   - Troubleshooting user issues
   - Feature limitations and workarounds
   - Performance optimization tips

3. Training materials:
   - Interactive tutorials
   - Video demonstrations
   - Practice exercises
   - Assessment quizzes

4. Quick reference:
   - Cheat sheet for common queries
   - Shortcut keys and tips
   - Field reference guide
   - Error message explanations

Focus on user adoption and productivity improvement.
```

---

## 🎯 **Phase 6: Optimization and Extension**

### Phase 6A: Performance Optimization

**Prompt for Performance Analysis:**
```
Analyze and optimize Smart Search performance:

Task: Create comprehensive performance analysis and optimization

Requirements:
1. Backend performance:
   - Database query optimization
   - Caching strategy effectiveness
   - Memory usage analysis
   - AI service response time optimization

2. Frontend performance:
   - Component rendering optimization
   - Bundle size analysis and reduction
   - Loading time improvement
   - Memory leak prevention

3. End-to-end performance:
   - Complete workflow timing analysis
   - User experience metrics
   - Scalability testing results
   - Performance regression testing

4. Optimization recommendations:
   - Database index recommendations
   - Caching improvements
   - Code optimization opportunities
   - Infrastructure scaling suggestions

Include performance benchmarks and monitoring setup.
```

### Phase 6B: Extension Framework

**Prompt for IP Module Extension:**
```
Extend Smart Search to IP (Inspection Process) module:

Task: Create IP module implementation as second module

Requirements:
1. IpModuleConfig implementation:
   - IP-specific field mappings
   - IP business rule validations
   - IP system prompt creation
   - IP query parameter conversion

2. IP module integration:
   - Modify ipList.html for SmartSearch component
   - Add event handlers to ipList.component.ts
   - Test integration with existing IP functionality
   - Verify security validation works

3. System prompt for IP:
   - IP-specific field descriptions
   - IP workflow understanding
   - IP query examples
   - IP business logic integration

4. Testing and validation:
   - IP-specific test cases
   - Integration testing with IP module
   - Performance testing with IP data
   - User acceptance testing

Use this implementation to validate the modular architecture design.
```

---

## 🔧 **Utility Prompts for Development**

### Debugging and Troubleshooting

**Prompt for Debugging Issues:**
```
I'm encountering an issue with [specific component/functionality]. 

Issue Details:
- What I'm trying to do: [description]
- What's happening: [current behavior]
- What I expected: [expected behavior]
- Error messages: [any error messages]
- Code context: [relevant code snippets]

Please help me:
1. Diagnose the root cause
2. Provide a solution with code examples
3. Suggest testing to prevent regression
4. Recommend best practices to avoid similar issues

Context: Smart Search implementation for TIP application using the modular architecture.
```

**Prompt for Code Review:**
```
Please review this code for the Smart Search implementation:

[Insert code here]

Review criteria:
1. Adherence to the modular architecture design
2. Security best practices and validation
3. Performance considerations
4. Error handling completeness
5. Code quality and maintainability
6. Integration with existing TIP patterns
7. Test coverage recommendations

Provide specific feedback and improvement suggestions.
```

### Testing and Validation

**Prompt for Test Case Creation:**
```
Create comprehensive test cases for [specific component]:

Requirements:
1. Unit tests covering all methods and edge cases
2. Integration tests for external dependencies
3. Security tests for validation scenarios
4. Performance tests for scalability
5. Error handling tests for failure scenarios

Component context: [describe the component and its role]
Dependencies: [list key dependencies]
Security considerations: [list security requirements]

Provide complete test implementations with setup, execution, and assertions.
```

**Prompt for Manual Testing Script:**
```
Create a manual testing script for Smart Search feature:

Requirements:
1. Step-by-step testing procedures
2. Expected results for each step
3. Error scenario testing
4. Performance validation steps
5. Security testing procedures
6. User experience validation

Include testing for:
- NC module integration
- Various query types and complexity
- Error handling and user feedback
- Mobile and desktop compatibility
- Accessibility compliance

Provide clear pass/fail criteria for each test.
```

---

## 📝 **Usage Instructions**

### How to Use These Prompts

1. **Copy the exact prompt text** - Don't paraphrase, use the prompts as written
2. **Provide context first** - Always start with the "Essential Context Prompt"
3. **Follow the phase order** - Complete phases sequentially for best results
4. **Validate each step** - Use testing prompts to verify implementation
5. **Reference the guides** - Always mention the implementation guide files

### Prompt Customization

When using these prompts, you can:
- **Add specific requirements** for your environment
- **Include error messages** you're encountering
- **Specify technology versions** you're using
- **Add business context** specific to your use case

### Success Validation

After each phase, use these validation prompts:
```
Validate the implementation for Phase [X]:

1. Review all code for compliance with the modular architecture
2. Check integration with existing TIP patterns
3. Verify security validation is working
4. Test error handling scenarios
5. Confirm performance meets requirements

Provide a checklist of completed items and any issues found.
```

---

## 🚨 **Important Notes**

### Context Preservation
- Always reference the implementation guide files
- Maintain the modular architecture principles
- Follow TIP's existing patterns and conventions
- Keep security as a top priority

### Quality Assurance
- Test each component thoroughly before moving to the next
- Validate integration points carefully
- Review security implications of all changes
- Document any deviations from the original plan

### Performance Considerations
- Monitor response times during development
- Test with realistic data volumes
- Validate caching effectiveness
- Check memory usage patterns

Use these prompts systematically to ensure efficient and high-quality implementation of the Smart Search feature! 🚀