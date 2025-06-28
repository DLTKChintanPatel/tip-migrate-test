# Natural Language Search (NLS) Database Implementation

## Overview

This directory contains the complete database implementation for the Smart Search Natural Language Search (NLS) feature in the TIP application. The implementation follows TIP database conventions and provides a robust foundation for AI-powered natural language querying.

## Architecture

### Database Tables

#### 1. NLS_PROMPTS
Stores AI system prompts for different TIP modules.

```sql
CREATE TABLE [dbo].[NLS_PROMPTS] (
    [PROMPT_ID] BIGINT IDENTITY(1,1) NOT NULL,           -- Primary key
    [MODULE_TYPE] VARCHAR(10) NOT NULL,                   -- TIP module (NC, IP, DM, etc.)
    [PROMPT_TEXT] NVARCHAR(MAX) NOT NULL,                 -- AI system prompt
    [IS_ACTIVE] BIT DEFAULT 1 NOT NULL,                   -- Active flag
    [CREATED_AT] DATETIME2 DEFAULT GETDATE() NOT NULL,    -- Creation timestamp
    [CREATED_BY] BIGINT NULL,                             -- Creator user ID
    [MODIFIED_AT] DATETIME2 NULL,                         -- Last modification
    [MODIFIED_BY] BIGINT NULL,                            -- Last modifier
    [NLS_PROMPTS_PK] BIGINT NOT NULL,                     -- TIP convention PK
    
    CONSTRAINT [PK_NLS_PROMPTS] PRIMARY KEY CLUSTERED ([PROMPT_ID] ASC),
    CONSTRAINT [UK_NLS_PROMPTS_PK] UNIQUE NONCLUSTERED ([NLS_PROMPTS_PK] ASC),
    CONSTRAINT [CK_NLS_PROMPTS_MODULE_TYPE] CHECK ([MODULE_TYPE] IN (
        'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
    ))
)
```

**Indexes:**
- `IDX_NLS_PROMPTS_MODULE_ACTIVE` on (MODULE_TYPE, IS_ACTIVE)

#### 2. NLS_HISTORY
Stores user query history and AI interaction logs.

```sql
CREATE TABLE [dbo].[NLS_HISTORY] (
    [HISTORY_ID] BIGINT IDENTITY(1,1) NOT NULL,          -- Primary key
    [USER_ID] BIGINT NOT NULL,                            -- User who made query
    [MODULE_TYPE] VARCHAR(10) NOT NULL,                   -- TIP module queried
    [QUESTION] NVARCHAR(MAX) NOT NULL,                    -- Original natural language query
    [QUESTION_HASH] VARCHAR(64) NOT NULL,                 -- SHA-256 hash for caching
    [QUERY_PARAMS] NVARCHAR(MAX) NULL,                    -- Generated query parameters (JSON)
    [LOG_DATE] DATETIME2 DEFAULT GETDATE() NOT NULL,      -- Query timestamp
    [AI_MODEL] VARCHAR(50) NULL,                          -- AI model used
    [PROMPT_TOKENS] INT NULL,                             -- Input tokens
    [COMPLETION_TOKENS] INT NULL,                         -- Output tokens
    [COST] DECIMAL(10,4) NULL,                            -- AI service cost
    [BUSINESS_UNIT] VARCHAR(10) NULL,                     -- Business unit context
    [NLS_HISTORY_PK] BIGINT NOT NULL,                     -- TIP convention PK
    
    CONSTRAINT [PK_NLS_HISTORY] PRIMARY KEY CLUSTERED ([HISTORY_ID] ASC),
    CONSTRAINT [UK_NLS_HISTORY_PK] UNIQUE NONCLUSTERED ([NLS_HISTORY_PK] ASC),
    CONSTRAINT [CK_NLS_HISTORY_MODULE_TYPE] CHECK ([MODULE_TYPE] IN (
        'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
    ))
)
```

**Indexes:**
- `IDX_NLS_HISTORY_USER_MODULE` on (USER_ID, MODULE_TYPE)
- `IDX_NLS_HISTORY_HASH` on (QUESTION_HASH)
- `IDX_NLS_HISTORY_DATE` on (LOG_DATE DESC)
- `IDX_NLS_HISTORY_USER_HASH_MODULE` on (USER_ID, QUESTION_HASH, MODULE_TYPE)

#### 3. NLS_SETTINGS
Configuration settings for AI behavior and system parameters.

```sql
CREATE TABLE [dbo].[NLS_SETTINGS] (
    [SETTING_ID] BIGINT IDENTITY(1,1) NOT NULL,          -- Primary key
    [NAME] VARCHAR(100) NOT NULL,                         -- Setting name
    [VALUE] NVARCHAR(MAX) NOT NULL,                       -- Setting value
    [MODULE_TYPE] VARCHAR(10) NULL,                       -- Module-specific (NULL = global)
    [DESCRIPTION] NVARCHAR(500) NULL,                     -- Setting description
    [MODIFIED_AT] DATETIME2 DEFAULT GETDATE() NOT NULL,   -- Last modification
    [MODIFIED_BY] BIGINT NULL,                            -- Last modifier
    [NLS_SETTINGS_PK] BIGINT NOT NULL,                    -- TIP convention PK
    
    CONSTRAINT [PK_NLS_SETTINGS] PRIMARY KEY CLUSTERED ([SETTING_ID] ASC),
    CONSTRAINT [UK_NLS_SETTINGS_PK] UNIQUE NONCLUSTERED ([NLS_SETTINGS_PK] ASC),
    CONSTRAINT [UK_NLS_SETTINGS_NAME_MODULE] UNIQUE NONCLUSTERED ([NAME] ASC, [MODULE_TYPE] ASC),
    CONSTRAINT [CK_NLS_SETTINGS_MODULE_TYPE] CHECK ([MODULE_TYPE] IS NULL OR [MODULE_TYPE] IN (
        'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
    ))
)
```

**Indexes:**
- `IDX_NLS_SETTINGS_NAME` on (NAME)
- `IDX_NLS_SETTINGS_MODULE` on (MODULE_TYPE)

## TIP Database Conventions

This implementation follows established TIP database patterns:

### 1. Primary Key Strategy
- **IDENTITY columns** for auto-incrementing primary keys
- **Separate PK columns** following TIP's `{TABLE_NAME}_PK` convention
- **Unique constraints** on the conventional PK fields

### 2. Naming Conventions
- **Table names** in UPPERCASE with underscores
- **Column names** in UPPERCASE with underscores
- **Constraint names** with descriptive prefixes (PK_, UK_, CK_, IDX_)

### 3. Data Types
- **BIGINT** for ID fields to match TIP's scale requirements
- **VARCHAR** for short text fields with specific lengths
- **NVARCHAR(MAX)** for large text content supporting Unicode
- **DATETIME2** for timestamp fields with better precision
- **DECIMAL(10,4)** for cost tracking with appropriate precision

### 4. Module Type Constraints
All tables include check constraints validating module types against the complete set of TIP modules:
- NC (Nonconformance)
- IP (Inspection Process)
- DM (Document Management)
- CA (Corrective Action)
- AM (Asset Management)
- CM (Configuration Management)
- RM (Risk Management)
- SM (Supplier Management)
- GT (Gage & Tool)
- TM (Training Management)
- RI (Receiving Inspection)
- WI (Work Instruction)
- SPC (Statistical Process Control)
- SFE (Shop Floor Execution)
- TC (Tool Crib)
- CH (Customer Handling)
- FAI (First Article Inspection)

### 5. Z_NEXT_ID Integration
The implementation properly integrates with TIP's `Z_NEXT_ID` table for ID management:
- Entries created for NLS_PROMPTS and NLS_SETTINGS
- Proper business unit handling (defaulting to 'PRD')
- Automatic ID sequencing following TIP patterns

## Default Data

### System Prompts
The migration includes a comprehensive NC (Nonconformance) system prompt that:
- Defines all available query fields
- Provides clear examples of natural language to JSON conversion
- Includes template variables for user and business unit context
- Supports complex operators and search options

### Global Settings
Essential configuration settings are pre-populated:
- `ai.max_tokens`: Maximum tokens for AI responses (1000)
- `ai.temperature`: Response creativity level (0.7)
- `ai.model`: AI model identifier (gpt-4)
- `cache.enabled`: Enable query caching (true)
- `cache.ttl_hours`: Cache time-to-live (24 hours)
- `security.max_query_length`: Maximum query length (500 chars)
- `security.enable_validation`: Enable security validation (true)
- `rate_limit.queries_per_hour`: Rate limiting (100/hour)
- `rate_limit.enabled`: Enable rate limiting (true)
- `audit.log_all_queries`: Comprehensive audit logging (true)

## Files Description

### Core Migration
- **`V1__Create_NLS_Tables.sql`**: Main migration script that creates all tables, indexes, constraints, and default data

### Validation & Testing
- **`validation/validate_nls_schema.sql`**: Comprehensive schema validation script
- **`validation/test_nls_performance.sql`**: Performance testing and benchmarking
- **`validation/insert_test_data.sql`**: Test data insertion for development/testing
- **`validation/cleanup_test_data.sql`**: Safe cleanup of test data
- **`run_all_tests.sql`**: Complete test suite runner

### Documentation
- **`README.md`**: This documentation file

## Installation Instructions

### 1. Primary Installation
Execute the main migration script:
```sql
-- Run the primary migration
:r V1__Create_NLS_Tables.sql
```

### 2. Validation
Run the complete test suite to verify installation:
```sql
-- Execute validation tests
:r run_all_tests.sql
```

### 3. Development Setup (Optional)
For development environments, add test data:
```sql
-- Add test data for development
:r validation/insert_test_data.sql
```

## Maintenance Procedures

### Regular Maintenance
1. **Monitor table growth**, especially NLS_HISTORY
2. **Update statistics** monthly on all NLS tables
3. **Check index fragmentation** and rebuild as needed
4. **Archive old history records** based on retention policy

### Performance Optimization
1. **Review query patterns** in NLS_HISTORY for optimization opportunities
2. **Monitor AI costs** using the cost tracking in NLS_HISTORY
3. **Adjust cache TTL** settings based on usage patterns
4. **Consider partitioning** NLS_HISTORY for very large datasets

### Security Considerations
1. **Regular backup** of NLS tables, especially NLS_PROMPTS
2. **Monitor access patterns** in NLS_HISTORY for anomalies
3. **Review and update** security settings periodically
4. **Audit AI prompt changes** through the modification tracking

## Troubleshooting

### Common Issues
1. **Migration fails**: Check SQL Server version compatibility and permissions
2. **Performance issues**: Review index usage and update statistics
3. **Constraint violations**: Verify module type values against supported list
4. **Z_NEXT_ID conflicts**: Check for existing entries and resolve conflicts

### Diagnostic Queries
```sql
-- Check table sizes
SELECT 
    t.name AS TableName,
    p.rows AS RowCount,
    (a.used_pages * 8) / 1024 AS SizeMB
FROM sys.tables t
INNER JOIN sys.indexes i ON t.object_id = i.object_id
INNER JOIN sys.partitions p ON i.object_id = p.object_id AND i.index_id = p.index_id
INNER JOIN sys.allocation_units a ON p.partition_id = a.container_id
WHERE t.name LIKE 'NLS_%' AND i.index_id <= 1
ORDER BY p.rows DESC

-- Check index fragmentation
SELECT 
    OBJECT_NAME(i.object_id) AS TableName,
    i.name AS IndexName,
    s.avg_fragmentation_in_percent,
    s.page_count
FROM sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED') s
INNER JOIN sys.indexes i ON s.object_id = i.object_id AND s.index_id = i.index_id
WHERE OBJECT_NAME(i.object_id) LIKE 'NLS_%'
AND s.avg_fragmentation_in_percent > 10
ORDER BY s.avg_fragmentation_in_percent DESC
```

## Version History

- **v1.0** (Initial Release)
  - Complete NLS database schema
  - Full TIP integration with naming conventions
  - Comprehensive validation and testing suite
  - Default NC module prompt and global settings
  - Performance optimization with appropriate indexes

## Support

For issues or questions regarding this database implementation:
1. Review the troubleshooting section above
2. Check the validation script outputs for specific errors
3. Verify TIP database convention compliance
4. Consult the main Smart Search implementation documentation