-- =============================================================================
-- TIP Natural Language Search (NLS) Database Migration
-- Version: 1.0
-- Description: Creates tables and indexes for Smart Search functionality
-- Author: Agent 7 - Configuration & Testing Agent
-- Date: 2025-06-27
-- =============================================================================

-- Drop tables if they exist (for clean re-run during development)
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[nls_history]') AND type in (N'U'))
    DROP TABLE [dbo].[nls_history];

IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[nls_settings]') AND type in (N'U'))
    DROP TABLE [dbo].[nls_settings];

IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[nls_prompts]') AND type in (N'U'))
    DROP TABLE [dbo].[nls_prompts];

-- =============================================================================
-- NLS Prompts Table
-- Stores system prompts for AI processing by module type
-- =============================================================================
CREATE TABLE [dbo].[nls_prompts] (
    [prompt_id] BIGINT IDENTITY(1,1) NOT NULL,
    [module_type] VARCHAR(10) NOT NULL,
    [prompt_text] NVARCHAR(MAX) NOT NULL,
    [is_active] BIT NOT NULL DEFAULT 1,
    [created_at] DATETIME2(7) NOT NULL DEFAULT GETDATE(),
    [created_by] BIGINT NULL,
    [modified_at] DATETIME2(7) NULL,
    [modified_by] BIGINT NULL,
    
    CONSTRAINT [PK_nls_prompts] PRIMARY KEY CLUSTERED ([prompt_id] ASC),
    CONSTRAINT [CK_nls_prompts_module_type] CHECK ([module_type] IN (
        'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 
        'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
    )),
    CONSTRAINT [CK_nls_prompts_prompt_text] CHECK (LEN([prompt_text]) > 0)
);

-- Index for fast lookup by module type and active status
CREATE NONCLUSTERED INDEX [IX_nls_prompts_module_active] 
ON [dbo].[nls_prompts] ([module_type] ASC, [is_active] ASC)
INCLUDE ([prompt_text], [created_at]);

-- =============================================================================
-- NLS History Table
-- Stores user query history for caching and analytics
-- =============================================================================
CREATE TABLE [dbo].[nls_history] (
    [history_id] BIGINT IDENTITY(1,1) NOT NULL,
    [user_id] BIGINT NOT NULL,
    [module_type] VARCHAR(10) NOT NULL,
    [question] NVARCHAR(MAX) NOT NULL,
    [question_hash] VARCHAR(64) NOT NULL,
    [query_params] NVARCHAR(MAX) NULL,
    [log_date] DATETIME2(7) NOT NULL DEFAULT GETDATE(),
    [ai_model] VARCHAR(50) NULL,
    [prompt_tokens] INT NULL,
    [completion_tokens] INT NULL,
    [cost] DECIMAL(10,4) NULL,
    
    CONSTRAINT [PK_nls_history] PRIMARY KEY CLUSTERED ([history_id] ASC),
    CONSTRAINT [CK_nls_history_module_type] CHECK ([module_type] IN (
        'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 
        'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
    )),
    CONSTRAINT [CK_nls_history_question] CHECK (LEN([question]) > 0),
    CONSTRAINT [CK_nls_history_question_hash] CHECK (LEN([question_hash]) = 64),
    CONSTRAINT [CK_nls_history_tokens] CHECK ([prompt_tokens] >= 0 AND [completion_tokens] >= 0),
    CONSTRAINT [CK_nls_history_cost] CHECK ([cost] >= 0)
);

-- Index for user query history lookup with pagination
CREATE NONCLUSTERED INDEX [IX_nls_history_user_module] 
ON [dbo].[nls_history] ([user_id] ASC, [module_type] ASC, [log_date] DESC)
INCLUDE ([question], [query_params]);

-- Index for fast cache lookup by question hash
CREATE NONCLUSTERED INDEX [IX_nls_history_hash] 
ON [dbo].[nls_history] ([question_hash] ASC, [user_id] ASC, [module_type] ASC)
INCLUDE ([query_params], [log_date]);

-- Index for analytics and reporting by date
CREATE NONCLUSTERED INDEX [IX_nls_history_date] 
ON [dbo].[nls_history] ([log_date] DESC)
INCLUDE ([user_id], [module_type], [ai_model], [prompt_tokens], [completion_tokens], [cost]);

-- Index for cost tracking and analytics
CREATE NONCLUSTERED INDEX [IX_nls_history_cost_analytics] 
ON [dbo].[nls_history] ([log_date] DESC, [ai_model] ASC)
INCLUDE ([prompt_tokens], [completion_tokens], [cost])
WHERE [cost] IS NOT NULL;

-- =============================================================================
-- NLS Settings Table
-- Stores configuration settings (global and module-specific)
-- =============================================================================
CREATE TABLE [dbo].[nls_settings] (
    [setting_id] BIGINT IDENTITY(1,1) NOT NULL,
    [name] VARCHAR(100) NOT NULL,
    [value] NVARCHAR(MAX) NOT NULL,
    [module_type] VARCHAR(10) NULL, -- NULL for global settings
    [description] NVARCHAR(500) NULL,
    [modified_at] DATETIME2(7) NOT NULL DEFAULT GETDATE(),
    [modified_by] BIGINT NULL,
    
    CONSTRAINT [PK_nls_settings] PRIMARY KEY CLUSTERED ([setting_id] ASC),
    CONSTRAINT [UQ_nls_settings_name_module] UNIQUE ([name], [module_type]),
    CONSTRAINT [CK_nls_settings_name] CHECK (LEN([name]) > 0),
    CONSTRAINT [CK_nls_settings_value] CHECK (LEN([value]) > 0),
    CONSTRAINT [CK_nls_settings_module_type] CHECK (
        [module_type] IS NULL OR [module_type] IN (
            'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 
            'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
        )
    )
);

-- Index for fast settings lookup by name
CREATE NONCLUSTERED INDEX [IX_nls_settings_name] 
ON [dbo].[nls_settings] ([name] ASC, [module_type] ASC)
INCLUDE ([value], [description]);

-- Index for module-specific settings lookup
CREATE NONCLUSTERED INDEX [IX_nls_settings_module] 
ON [dbo].[nls_settings] ([module_type] ASC)
INCLUDE ([name], [value], [description])
WHERE [module_type] IS NOT NULL;

-- =============================================================================
-- Insert Default NC System Prompt
-- =============================================================================
INSERT INTO [dbo].[nls_prompts] ([module_type], [prompt_text], [is_active], [created_at], [created_by])
VALUES (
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

-- =============================================================================
-- Insert Default Global Settings
-- =============================================================================
INSERT INTO [dbo].[nls_settings] ([name], [value], [description], [modified_at], [modified_by]) 
VALUES 
    ('ai.max_tokens', '1000', 'Maximum tokens for AI responses', GETDATE(), 1),
    ('ai.temperature', '0.7', 'AI response temperature setting (0.0-2.0)', GETDATE(), 1),
    ('ai.top_p', '0.95', 'AI nucleus sampling parameter', GETDATE(), 1),
    ('ai.frequency_penalty', '0', 'AI frequency penalty parameter', GETDATE(), 1),
    ('ai.presence_penalty', '0', 'AI presence penalty parameter', GETDATE(), 1),
    ('cache.enabled', 'true', 'Enable query result caching', GETDATE(), 1),
    ('cache.ttl_hours', '24', 'Cache time-to-live in hours', GETDATE(), 1),
    ('security.max_query_length', '500', 'Maximum natural language query length', GETDATE(), 1),
    ('security.rate_limit_per_minute', '20', 'Rate limit requests per minute per user', GETDATE(), 1),
    ('security.audit_enabled', 'true', 'Enable security audit logging', GETDATE(), 1),
    ('monitoring.metrics_enabled', 'true', 'Enable performance metrics collection', GETDATE(), 1),
    ('monitoring.cost_tracking_enabled', 'true', 'Enable AI cost tracking', GETDATE(), 1);

-- =============================================================================
-- Insert NC Module-Specific Settings
-- =============================================================================
INSERT INTO [dbo].[nls_settings] ([name], [value], [module_type], [description], [modified_at], [modified_by]) 
VALUES 
    ('search.default_limit', '50', 'NC', 'Default search result limit for NC module', GETDATE(), 1),
    ('search.max_limit', '1000', 'NC', 'Maximum search result limit for NC module', GETDATE(), 1),
    ('fields.default_sort', 'nc_date_creat DESC', 'NC', 'Default sort order for NC searches', GETDATE(), 1),
    ('validation.required_fields', '[]', 'NC', 'JSON array of required fields for NC searches', GETDATE(), 1),
    ('ui.show_examples', 'true', 'NC', 'Show example queries in UI for NC module', GETDATE(), 1);

-- =============================================================================
-- Create Performance Statistics
-- =============================================================================

-- Update statistics for optimal query performance
UPDATE STATISTICS [dbo].[nls_prompts];
UPDATE STATISTICS [dbo].[nls_history];
UPDATE STATISTICS [dbo].[nls_settings];

-- =============================================================================
-- Grant Permissions (adjust based on your security model)
-- =============================================================================

-- Grant permissions to application role (adjust role name as needed)
-- GRANT SELECT, INSERT, UPDATE ON [dbo].[nls_prompts] TO [TipApplicationRole];
-- GRANT SELECT, INSERT, UPDATE ON [dbo].[nls_history] TO [TipApplicationRole];
-- GRANT SELECT, INSERT, UPDATE ON [dbo].[nls_settings] TO [TipApplicationRole];

-- =============================================================================
-- Verification Queries
-- =============================================================================

-- Verify table creation
SELECT 
    t.name AS table_name,
    c.name AS column_name,
    ty.name AS data_type,
    c.max_length,
    c.is_nullable,
    c.is_identity
FROM sys.tables t
JOIN sys.columns c ON t.object_id = c.object_id
JOIN sys.types ty ON c.user_type_id = ty.user_type_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
ORDER BY t.name, c.column_id;

-- Verify indexes
SELECT 
    t.name AS table_name,
    i.name AS index_name,
    i.type_desc,
    i.is_unique,
    STRING_AGG(c.name, ', ') WITHIN GROUP (ORDER BY ic.key_ordinal) AS columns
FROM sys.tables t
JOIN sys.indexes i ON t.object_id = i.object_id
JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
JOIN sys.columns c ON ic.object_id = c.object_id AND ic.column_id = c.column_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
    AND i.type > 0  -- Exclude heaps
GROUP BY t.name, i.name, i.type_desc, i.is_unique
ORDER BY t.name, i.name;

-- Verify constraints
SELECT 
    t.name AS table_name,
    cc.name AS constraint_name,
    cc.definition
FROM sys.tables t
JOIN sys.check_constraints cc ON t.object_id = cc.parent_object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
ORDER BY t.name, cc.name;

-- Verify data insertion
SELECT 'nls_prompts' AS table_name, COUNT(*) AS record_count FROM [dbo].[nls_prompts]
UNION ALL
SELECT 'nls_history', COUNT(*) FROM [dbo].[nls_history]
UNION ALL
SELECT 'nls_settings', COUNT(*) FROM [dbo].[nls_settings];

-- =============================================================================
-- Migration Complete
-- =============================================================================
PRINT 'NLS database migration completed successfully';
PRINT 'Created tables: nls_prompts, nls_history, nls_settings';
PRINT 'Created indexes and constraints for optimal performance';
PRINT 'Inserted default configuration data';