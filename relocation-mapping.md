# Smart-Search NLS Component Relocation Mapping

## Overview
This document provides a comprehensive mapping of where each smart-search NLS component should be relocated to follow the established TIP project architecture patterns.

## Relocation Mapping

### 1. Angular Client Components

#### Current Location → Target Location

**Main Component Files:**
```
FROM: /smart-search/smart-search.component.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.component.ts

FROM: /smart-search/smart-search.html  
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.html

FROM: /smart-search/smart-search.module.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.module.ts

FROM: /smart-search/smart-search.service.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.service.ts

FROM: /smart-search/smart-search.domain.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.domain.ts

FROM: /smart-search/smart-search.css
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.css

FROM: /smart-search/smart-search.component.spec.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.component.spec.ts
```

**Additional Component Files:**
```
FROM: /smart-search/nc-integration-example.html
TO:   /code/client/src/sm_client/app/components/smartSearch/ncIntegrationExample.html

FROM: /smart-search/README.md
TO:   /code/client/src/sm_client/app/components/smartSearch/README.md
```

**Extension Files:**
```
FROM: /ncList.component.extension.ts
TO:   /code/client/src/sm_client/app/components/nonconformance/ncList/ncList.component.ts (merge)

FROM: /ncList.component.ts  
TO:   /code/client/src/sm_client/app/components/nonconformance/ncList/ncList.component.ts (merge)

FROM: /ncList.html
TO:   /code/client/src/sm_client/app/components/nonconformance/ncList/ncList.html (merge)

FROM: /components.module.extension.ts
TO:   /code/client/src/sm_client/app/components/components.module.ts (merge)

FROM: /angularDataService.extension.ts
TO:   /code/client/src/sm_client/app/common/dataservice/angularDataService.service.ts (merge)
```

**State Configuration:**
```
NEW FILE: /code/client/src/sm_client/app/components/smartSearch/smartSearch.state.ts
CONTENT: UI-Router state configuration following established patterns
```

### 2. Java Server Components

#### Backend API Controller
```
CREATE: /code/server/TipQAWeb/src/main/java/com/tiptech/api/smartsearch/SmartSearchController.java
PATTERN: Follow existing API controller patterns with @RestController, security validation
```

#### Service Layer
```
CREATE: /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/SmartSearchService.java
PATTERN: Follow @Service annotation, @Autowired dependencies pattern
```

#### DTOs
```
CREATE: /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SmartSearchRequestDTO.java
CREATE: /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/SmartSearchResponseDTO.java
CREATE: /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/dto/NlsHistoryDTO.java
PATTERN: Follow existing DTO patterns with Jackson annotations
```

#### Domain Entities
```
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/domain/NlsSearch.java
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/domain/NlsHistory.java  
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/domain/NlsSettings.java
PATTERN: Follow Hibernate entity patterns extending DomainBase
```

#### DAO Layer
```
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/NlsSearchDAO.java
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/NlsHistoryDAO.java
CREATE: /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/NlsSettingsDAO.java  
PATTERN: Follow BaseDAO extension pattern with Criteria API usage
```

### 3. Database Scripts

#### Migration Scripts
```
CREATE: /database/migrations/V2__Create_Smart_Search_NLS_Tables.sql
CONTENT: Proper Flyway migration script following V{number}__{description}.sql pattern

CREATE: /database/Update/oracle/o250628a.sql
CREATE: /database/Update/sqlserver/m250628a.sql
CONTENT: Platform-specific update scripts following established versioning pattern
```

#### Table Creation Scripts
```
CREATE: /database/Default/oracle/NLS_SEARCH.sql
CREATE: /database/Default/oracle/NLS_HISTORY.sql
CREATE: /database/Default/oracle/NLS_SETTINGS.sql

CREATE: /database/Default/sqlserver/NLS_SEARCH.sql
CREATE: /database/Default/sqlserver/NLS_HISTORY.sql  
CREATE: /database/Default/sqlserver/NLS_SETTINGS.sql
PATTERN: Follow prefix-based naming (NLS_*) and platform-specific implementations
```

#### Demo Data Scripts
```
CREATE: /database/Demo/oracle/NLS_SEARCH.sql
CREATE: /database/Demo/oracle/NLS_HISTORY.sql
CREATE: /database/Demo/oracle/NLS_SETTINGS.sql

CREATE: /database/Demo/sqlserver/NLS_SEARCH.sql
CREATE: /database/Demo/sqlserver/NLS_HISTORY.sql
CREATE: /database/Demo/sqlserver/NLS_SETTINGS.sql
CONTENT: Sample data for development and testing
```

### 4. Test Files

#### Frontend Tests
```
FROM: /tests/frontend/smart-search.component.spec.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.component.spec.ts

FROM: /tests/frontend/smart-search.service.spec.ts  
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.service.spec.ts

FROM: /tests/e2e/smart-search-e2e.spec.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.e2e.spec.ts
```

#### Backend Tests
```
FROM: /tests/backend/unit/NlsServiceTest.java
TO:   /code/server/TipQAServices/src/test/java/com/tiptech/tipqaservices/service/SmartSearchServiceTest.java

FROM: /tests/backend/integration/NlsControllerIntegrationTest.java
TO:   /code/server/TipQAWeb/src/test/java/com/tiptech/api/smartsearch/SmartSearchControllerIntegrationTest.java

FROM: /tests/security/NlsSecurityValidatorTest.java
TO:   /code/server/TipQAWeb/src/test/java/com/tiptech/api/smartsearch/SmartSearchSecurityTest.java
```

#### Database Tests
```
CREATE: /database/test-scripts/smart_search_test_data.sql
CREATE: /database/test-scripts/smart_search_validation.sql
PATTERN: Follow existing test script patterns for validation
```

### 5. Configuration Files

#### Maven Dependencies
```
MODIFY: /code/server/TipQAWeb/pom.xml
MODIFY: /code/server/TipQAServices/pom.xml  
MODIFY: /code/server/TipQADataModel/pom.xml
ACTION: Add any new dependencies needed for NLS functionality
```

#### Angular Configuration
```
MODIFY: /code/client/src/sm_client/app/components/components.module.ts
ACTION: Import and declare SmartSearchModule following established patterns
```

#### Spring Configuration
```
MODIFY: /code/server/TipQAWeb/src/main/webapp/WEB-INF/TipQA-servlet.xml
ACTION: Add component scanning for smartsearch package if needed
```

### 6. Documentation Files

#### Component Documentation
```
FROM: /smart-search/README.md
TO:   /code/client/src/sm_client/app/components/smartSearch/README.md

CREATE: /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/README.md
CONTENT: Service layer documentation

CREATE: /database/migrations/README.md  
CONTENT: Database migration documentation for smart search
```

#### Project Documentation
```
RELOCATE: Move all root-level documentation to appropriate locations:
- Implementation guides → /documentation/
- Integration guides → /documentation/
- Testing documentation → /tests/README.md
```

### 7. Integration Files

#### Test Integration
```
FROM: /integration-test.ts
TO:   /code/client/src/sm_client/app/components/smartSearch/smartSearch.integration.spec.ts
```

## Naming Convention Changes

### File Naming Adjustments
```
smart-search.* → smartSearch.*
nc-integration-example.html → ncIntegrationExample.html
```

### Package/Namespace Adjustments
```
Angular: SmartSearchComponent, SmartSearchService, SmartSearchModule
Java: com.tiptech.api.smartsearch, com.tiptech.tipqaservices.service.SmartSearchService
Database: NLS_* table prefix following established patterns
```

## Integration Points

### Angular Module Integration
- Add SmartSearchModule to components.module.ts imports
- Configure UI-Router states in smartSearch.state.ts
- Integrate with existing nonconformance module

### Spring Integration  
- Add @ComponentScan for smartsearch package
- Configure security mappings for new API endpoints
- Integrate with existing transaction management

### Database Integration
- Add foreign key relationships to existing tables
- Follow established audit trail patterns
- Integrate with existing ID generation patterns

## Post-Relocation Validation

### Required Updates After Move
1. Update all import statements in Angular components
2. Update package declarations in Java files  
3. Update database script references
4. Update test configurations
5. Update build configurations
6. Update documentation cross-references

### Testing Requirements
1. Unit tests must pass in new locations
2. Integration tests must verify cross-module communication
3. E2E tests must verify full workflow
4. Database scripts must execute without errors
5. Build process must complete successfully

This mapping ensures the smart-search NLS implementation follows all established TIP project patterns and integrates seamlessly with the existing architecture.