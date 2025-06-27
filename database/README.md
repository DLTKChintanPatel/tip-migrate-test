# NLS Database Schema Documentation

## Overview

This directory contains the complete database schema and validation scripts for the TIP Natural Language Search (NLS) system. The schema is designed for SQL Server and supports a modular architecture that can extend to multiple TIP modules.

## Files in this Directory

### 1. V1__Create_NLS_Tables.sql
**Main Migration Script**
- Creates all NLS database tables with proper constraints and indexes
- Inserts default data (NC system prompt and global settings)
- Includes comprehensive verification and error handling
- Uses SQL Server-specific syntax (IDENTITY, NVARCHAR(MAX), DATETIME2)

### 2. test_nls_schema_validation.sql
**Schema Validation Test Suite**
- Validates table existence and structure
- Checks all constraints, indexes, and foreign keys
- Verifies default data insertion
- Tests data types and column properties
- Comprehensive test reporting with pass/fail status

### 3. test_nls_crud_operations.sql
**CRUD Operations Test Suite**
- Tests Create, Read, Update, Delete operations on all tables
- Validates foreign key relationships
- Tests computed columns and business logic
- Performance testing for common query patterns
- All tests run in transactions and clean up automatically

### 4. test_nls_constraints.sql
**Constraints Validation Test Suite**
- Tests all check constraints and business rules
- Validates module type restrictions
- Tests unique constraints and data integrity
- Edge case testing with boundary values
- Comprehensive constraint verification

## Database Schema Overview

### Tables Created

#### 1. nls_prompts
Stores AI system prompts for each module type.

**Columns:**
- `prompt_id` (BIGINT IDENTITY) - Primary key
- `module_type` (VARCHAR(10)) - Module identifier (NC, IP, DM, etc.)
- `prompt_text` (NVARCHAR(MAX)) - The AI system prompt
- `is_active` (BIT) - Whether this prompt is active
- `created_at` (DATETIME2) - Creation timestamp
- `created_by` (BIGINT) - User who created the prompt
- `modified_at` (DATETIME2) - Last modification timestamp
- `modified_by` (BIGINT) - User who last modified the prompt

**Constraints:**
- Module type restricted to valid TIP modules
- Prompt text cannot be empty
- Default is_active = 1

**Indexes:**
- Performance index on module_type + is_active
- Index on created_at for audit purposes

#### 2. nls_history
Stores user query history with caching and cost tracking.

**Columns:**
- `history_id` (BIGINT IDENTITY) - Primary key
- `user_id` (BIGINT) - User who made the query
- `module_type` (VARCHAR(10)) - Module being queried
- `question` (NVARCHAR(MAX)) - Original natural language query
- `question_hash` (VARCHAR(64)) - SHA256 hash for caching
- `query_params` (NVARCHAR(MAX)) - Generated query parameters (JSON)
- `log_date` (DATETIME2) - When the query was made
- `prompt_id` (BIGINT) - Reference to prompt used (FK to nls_prompts)
- `ai_model` (VARCHAR(50)) - AI model used for processing
- `prompt_tokens` (INT) - Number of prompt tokens used
- `completion_tokens` (INT) - Number of completion tokens used
- `total_tokens` (Computed) - Sum of prompt + completion tokens
- `cost` (DECIMAL(10,4)) - Cost of the AI request

**Constraints:**
- Module type restricted to valid TIP modules
- Question and question_hash cannot be empty
- User ID must be positive
- Token counts must be non-negative
- Cost must be non-negative
- Unique constraint on question_hash + user_id + module_type for caching

**Indexes:**
- Performance index on user_id + module_type
- Fast cache lookup index on question_hash
- Index on log_date for history queries
- Index on module_type for reporting
- Cost tracking index for monitoring

#### 3. nls_settings
Stores global and module-specific configuration settings.

**Columns:**
- `setting_id` (BIGINT IDENTITY) - Primary key
- `name` (VARCHAR(100)) - Setting name
- `value` (NVARCHAR(MAX)) - Setting value
- `module_type` (VARCHAR(10)) - Module type (NULL for global settings)
- `description` (NVARCHAR(500)) - Setting description
- `data_type` (VARCHAR(20)) - Data type (string, int, decimal, boolean, json)
- `is_encrypted` (BIT) - Whether the value is encrypted
- `modified_at` (DATETIME2) - Last modification timestamp
- `modified_by` (BIGINT) - User who last modified the setting

**Constraints:**
- Module type restricted to valid TIP modules or NULL
- Name and value cannot be empty
- Data type restricted to valid types
- Unique constraint on name + module_type combination

**Indexes:**
- Performance index on name
- Index on module_type
- Index on modified_at for audit purposes

## Default Data

### NC System Prompt
A comprehensive system prompt for the NC (Nonconformance) module that includes:
- Available query fields and their descriptions
- Search options (showLine, showTrace, limitToLevelOne)
- Response format requirements
- Example queries and responses
- User context variables ({{userId}}, {{businessUnit}})

### Global Settings
Default global configuration settings:
- AI parameters (max_tokens, temperature, top_p, etc.)
- Cache configuration (enabled, TTL)
- Security settings (max_query_length, validation enabled)
- Rate limiting configuration
- Cost monitoring thresholds

### NC Module Settings
Module-specific settings for the NC module:
- Maximum results limit
- Default sorting preferences
- Feature enablement flags
- Default date range settings

## Module Types Supported

The schema supports the following TIP module types:
- NC (Nonconformance)
- IP (Inspection Process)
- DM (Document Management)
- CA (Corrective Action)
- AM (Audit Management)
- CM (Calibration Management)
- RM (Risk Management)
- SM (Supplier Management)
- GT (Gage/Tool Management)
- TM (Training Management)
- RI (Receiving Inspection)
- WI (Work Instruction)
- SPC (Statistical Process Control)
- SFE (Shop Floor Execution)
- TC (Test Certificate)
- CH (Customer Handling)
- FAI (First Article Inspection)

## Performance Considerations

### Indexing Strategy
- Primary focus on user_id and module_type for user-specific queries
- Optimized cache lookup using question_hash
- Date-based indexes for history and audit queries
- Covering indexes to minimize key lookups

### Caching Mechanism
- Unique constraint on question_hash + user_id + module_type prevents duplicate cache entries
- SHA256 hash provides reliable cache key generation
- Cache TTL configured via settings table

### Query Optimization
- All tables use IDENTITY columns for efficient primary key lookups
- Foreign key relationships properly indexed
- Computed columns persisted for performance
- NVARCHAR(MAX) used appropriately for large text fields

## Security Features

### Data Validation
- Check constraints enforce business rules at database level
- Module type restrictions prevent invalid data entry
- Non-negative constraints on token counts and costs
- Empty string validation on critical fields

### Encryption Support
- is_encrypted flag in settings table for sensitive configuration
- Framework ready for encrypted storage of API keys and credentials

### Audit Trail
- created_at, modified_at timestamps on all tables
- created_by, modified_by user tracking
- Complete history preservation in nls_history table

## Testing Strategy

### Comprehensive Test Coverage
1. **Schema Validation** - Verifies table structure, constraints, and indexes
2. **CRUD Operations** - Tests all database operations with realistic data
3. **Constraint Validation** - Ensures all business rules are enforced
4. **Performance Testing** - Validates query performance and indexing

### Test Execution
All test scripts are designed to:
- Run in isolated transactions
- Provide detailed pass/fail reporting
- Clean up test data automatically
- Not interfere with existing data

### Running the Tests
```sql
-- Run all tests in sequence
-- 1. Schema validation
:r test_nls_schema_validation.sql

-- 2. CRUD operations
:r test_nls_crud_operations.sql

-- 3. Constraint validation
:r test_nls_constraints.sql
```

## Installation Instructions

### Prerequisites
- SQL Server 2016 or later (for DATETIME2 and JSON support)
- Database with sufficient permissions to create tables and indexes
- Recommended: 500MB free space for initial schema and indexes

### Installation Steps
1. **Run the migration script:**
   ```sql
   :r V1__Create_NLS_Tables.sql
   ```

2. **Validate the installation:**
   ```sql
   :r test_nls_schema_validation.sql
   ```

3. **Optional: Run comprehensive tests:**
   ```sql
   :r test_nls_crud_operations.sql
   :r test_nls_constraints.sql
   ```

### Verification
After installation, verify the schema:
```sql
-- Check table creation
SELECT name FROM sys.tables WHERE name LIKE 'nls_%';

-- Check default data
SELECT COUNT(*) as prompt_count FROM nls_prompts WHERE module_type = 'NC';
SELECT COUNT(*) as setting_count FROM nls_settings;

-- Check constraints
SELECT COUNT(*) as constraint_count 
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
WHERE CONSTRAINT_NAME LIKE 'ck_nls_%';
```

## Maintenance

### Regular Maintenance Tasks
1. **Monitor nls_history growth** - Archive old records based on retention policy
2. **Update AI cost rates** - Adjust cost calculation settings as needed
3. **Review prompt effectiveness** - Update system prompts based on usage analytics
4. **Index maintenance** - Regular index rebuilds on high-volume tables

### Performance Monitoring
- Monitor nls_history table size and query performance
- Track AI costs using the cost tracking fields
- Review cache hit rates using the caching mechanism

### Backup Considerations
- Include all three tables in regular database backups
- Consider separate backup schedule for nls_history due to volume
- Document prompt versioning for rollback scenarios

## Troubleshooting

### Common Issues
1. **Migration failures** - Check SQL Server version compatibility
2. **Constraint violations** - Review module type values and data validation
3. **Performance issues** - Verify index usage and table statistics
4. **Foreign key errors** - Ensure referential integrity in data loads

### Debug Queries
```sql
-- Check table sizes
SELECT 
    t.name AS table_name,
    p.rows AS row_count,
    (SUM(a.total_pages) * 8) / 1024 AS size_mb
FROM sys.tables t
JOIN sys.indexes i ON t.object_id = i.object_id
JOIN sys.partitions p ON i.object_id = p.object_id AND i.index_id = p.index_id
JOIN sys.allocation_units a ON p.partition_id = a.container_id
WHERE t.name LIKE 'nls_%'
GROUP BY t.name, p.rows;

-- Check constraint status
SELECT 
    t.name AS table_name,
    c.name AS constraint_name,
    c.is_disabled
FROM sys.tables t
JOIN sys.check_constraints c ON t.object_id = c.parent_object_id
WHERE t.name LIKE 'nls_%';

-- Check index usage
SELECT 
    t.name AS table_name,
    i.name AS index_name,
    s.user_seeks,
    s.user_scans,
    s.user_lookups
FROM sys.tables t
JOIN sys.indexes i ON t.object_id = i.object_id
LEFT JOIN sys.dm_db_index_usage_stats s ON i.object_id = s.object_id AND i.index_id = s.index_id
WHERE t.name LIKE 'nls_%'
ORDER BY t.name, i.name;
```

## Extension Guide

### Adding New Modules
1. Update module type constraints in all three tables
2. Create module-specific system prompt
3. Add module-specific settings as needed
4. Update test scripts to include new module

### Schema Evolution
- Use versioned migration scripts (V2__, V3__, etc.)
- Maintain backward compatibility where possible
- Document all schema changes thoroughly
- Test migrations on copy of production data

## Support

For questions or issues with the NLS database schema:
1. Review the test scripts for examples of proper usage
2. Check the constraint definitions for business rule validation
3. Refer to the default data for configuration examples
4. Consult the TIP database documentation for integration patterns