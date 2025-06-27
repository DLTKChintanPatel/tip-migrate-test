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
    -- 2. CREATE NLS_HISTORY TABLE  
    -- Purpose: Stores user query history with caching and cost tracking
    -- =============================================================================
    
    PRINT 'Creating nls_history table...';
    
    CREATE TABLE nls_history (
        history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
        user_id BIGINT NOT NULL,
        module_type VARCHAR(10) NOT NULL,
        question NVARCHAR(MAX) NOT NULL,
        question_hash VARCHAR(64) NOT NULL,
        query_params NVARCHAR(MAX) NULL, -- JSON storage of parsed parameters
        log_date DATETIME2 NOT NULL DEFAULT GETDATE(),
        prompt_id BIGINT NULL, -- Reference to the prompt used
        ai_model VARCHAR(50) NULL,
        prompt_tokens INT NULL,
        completion_tokens INT NULL,
        total_tokens AS (ISNULL(prompt_tokens, 0) + ISNULL(completion_tokens, 0)) PERSISTED,
        cost DECIMAL(10,4) NULL,
        
        -- Constraints
        CONSTRAINT ck_nls_history_module_type CHECK (
            module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI')
        ),
        CONSTRAINT ck_nls_history_question_not_empty CHECK (LEN(question) > 0),
        CONSTRAINT ck_nls_history_question_hash_not_empty CHECK (LEN(question_hash) > 0),
        CONSTRAINT ck_nls_history_user_id_positive CHECK (user_id > 0),
        CONSTRAINT ck_nls_history_tokens_non_negative CHECK (
            (prompt_tokens IS NULL OR prompt_tokens >= 0) AND
            (completion_tokens IS NULL OR completion_tokens >= 0)
        ),
        CONSTRAINT ck_nls_history_cost_non_negative CHECK (cost IS NULL OR cost >= 0)
    );
    
    -- Performance indexes for nls_history
    CREATE INDEX idx_nls_history_user_module ON nls_history(user_id, module_type) 
        INCLUDE (question, log_date);
    CREATE INDEX idx_nls_history_question_hash ON nls_history(question_hash) 
        INCLUDE (user_id, module_type, query_params);
    CREATE INDEX idx_nls_history_log_date ON nls_history(log_date DESC) 
        INCLUDE (user_id, module_type, question);
    CREATE INDEX idx_nls_history_module_type ON nls_history(module_type) 
        INCLUDE (user_id, log_date);
    CREATE INDEX idx_nls_history_cost_tracking ON nls_history(log_date, ai_model) 
        INCLUDE (prompt_tokens, completion_tokens, cost);
    
    -- Unique index for caching - prevents duplicate entries for same user/module/hash
    CREATE UNIQUE INDEX uq_nls_history_cache_key ON nls_history(question_hash, user_id, module_type);
    
    PRINT 'nls_history table created successfully.';
    
    -- =============================================================================
    -- 3. CREATE NLS_SETTINGS TABLE
    -- Purpose: Stores global and module-specific configuration settings
    -- =============================================================================
    
    PRINT 'Creating nls_settings table...';
    
    CREATE TABLE nls_settings (
        setting_id BIGINT IDENTITY(1,1) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        value NVARCHAR(MAX) NOT NULL,
        module_type VARCHAR(10) NULL, -- NULL for global settings
        description NVARCHAR(500) NULL,
        data_type VARCHAR(20) NOT NULL DEFAULT 'string', -- string, int, decimal, boolean, json
        is_encrypted BIT NOT NULL DEFAULT 0, -- For sensitive settings like API keys
        modified_at DATETIME2 NOT NULL DEFAULT GETDATE(),
        modified_by BIGINT NULL,
        
        -- Constraints
        CONSTRAINT ck_nls_settings_name_not_empty CHECK (LEN(name) > 0),
        CONSTRAINT ck_nls_settings_value_not_empty CHECK (LEN(value) > 0),
        CONSTRAINT ck_nls_settings_module_type CHECK (
            module_type IS NULL OR 
            module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI')
        ),
        CONSTRAINT ck_nls_settings_data_type CHECK (
            data_type IN ('string', 'int', 'decimal', 'boolean', 'json')
        ),
        CONSTRAINT uq_nls_settings_name_module UNIQUE (name, module_type)
    );
    
    -- Performance indexes for nls_settings
    CREATE INDEX idx_nls_settings_name ON nls_settings(name) 
        INCLUDE (value, module_type, data_type);
    CREATE INDEX idx_nls_settings_module_type ON nls_settings(module_type) 
        INCLUDE (name, value, data_type);
    CREATE INDEX idx_nls_settings_modified_at ON nls_settings(modified_at DESC);
    
    PRINT 'nls_settings table created successfully.';
    
    -- =============================================================================
    -- 4. CREATE FOREIGN KEY RELATIONSHIPS
    -- =============================================================================
    
    PRINT 'Creating foreign key relationships...';
    
    -- Add foreign key from nls_history to nls_prompts (optional reference)
    ALTER TABLE nls_history
    ADD CONSTRAINT fk_nls_history_prompt_id 
        FOREIGN KEY (prompt_id) REFERENCES nls_prompts(prompt_id);
    
    PRINT 'Foreign key relationships created successfully.';
    
    -- =============================================================================
    -- 5. INSERT DEFAULT NC SYSTEM PROMPT
    -- =============================================================================
    
    PRINT 'Inserting default NC system prompt...';
    
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) 
    VALUES (
        'NC',
        N'You are an AI assistant that translates natural language queries about nonconformance (NC) records into structured query parameters for the TIP system.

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
        1 -- System user ID
    );
    
    PRINT 'Default NC system prompt inserted successfully.';
    
    -- =============================================================================
    -- 6. INSERT DEFAULT GLOBAL SETTINGS
    -- =============================================================================
    
    PRINT 'Inserting default global settings...';
    
    INSERT INTO nls_settings (name, value, module_type, description, data_type, modified_at, modified_by) 
    VALUES 
        ('ai.max_tokens', '1000', NULL, 'Maximum tokens for AI responses', 'int', GETDATE(), 1),
        ('ai.temperature', '0.7', NULL, 'AI response temperature setting (0.0-1.0)', 'decimal', GETDATE(), 1),
        ('ai.top_p', '0.95', NULL, 'AI response top_p setting (0.0-1.0)', 'decimal', GETDATE(), 1),
        ('ai.frequency_penalty', '0', NULL, 'AI frequency penalty setting', 'decimal', GETDATE(), 1),
        ('ai.presence_penalty', '0', NULL, 'AI presence penalty setting', 'decimal', GETDATE(), 1),
        ('cache.enabled', 'true', NULL, 'Enable query result caching', 'boolean', GETDATE(), 1),
        ('cache.ttl_hours', '24', NULL, 'Cache time-to-live in hours', 'int', GETDATE(), 1),
        ('security.max_query_length', '500', NULL, 'Maximum natural language query length', 'int', GETDATE(), 1),
        ('security.enable_validation', 'true', NULL, 'Enable security validation for AI responses', 'boolean', GETDATE(), 1),
        ('security.audit_logging', 'true', NULL, 'Enable audit logging for NLS operations', 'boolean', GETDATE(), 1),
        ('rate_limiting.queries_per_hour', '100', NULL, 'Maximum queries per user per hour', 'int', GETDATE(), 1),
        ('rate_limiting.enabled', 'true', NULL, 'Enable rate limiting for NLS queries', 'boolean', GETDATE(), 1),
        ('monitoring.enable_cost_tracking', 'true', NULL, 'Enable AI cost tracking and reporting', 'boolean', GETDATE(), 1),
        ('monitoring.cost_alert_threshold', '10.00', NULL, 'Daily cost threshold for alerts (USD)', 'decimal', GETDATE(), 1);
    
    PRINT 'Default global settings inserted successfully.';
    
    -- =============================================================================
    -- 7. INSERT MODULE-SPECIFIC SETTINGS FOR NC
    -- =============================================================================
    
    PRINT 'Inserting NC module-specific settings...';
    
    INSERT INTO nls_settings (name, value, module_type, description, data_type, modified_at, modified_by) 
    VALUES 
        ('max_results', '1000', 'NC', 'Maximum number of NC records to return', 'int', GETDATE(), 1),
        ('default_sort_field', 'nc_date_creat', 'NC', 'Default field to sort NC results by', 'string', GETDATE(), 1),
        ('default_sort_order', 'DESC', 'NC', 'Default sort order for NC results', 'string', GETDATE(), 1),
        ('enable_line_details', 'true', 'NC', 'Allow showing line details in NC queries', 'boolean', GETDATE(), 1),
        ('enable_traceability', 'true', 'NC', 'Allow showing traceability in NC queries', 'boolean', GETDATE(), 1),
        ('default_date_range_days', '30', 'NC', 'Default date range in days when no date specified', 'int', GETDATE(), 1);
    
    PRINT 'NC module-specific settings inserted successfully.';
    
    -- =============================================================================
    -- 8. VERIFICATION QUERIES
    -- =============================================================================
    
    PRINT 'Running verification queries...';
    
    -- Verify table creation
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_prompts')
        PRINT '✓ nls_prompts table exists';
    ELSE
        THROW 50001, 'nls_prompts table was not created', 1;
    
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_history') 
        PRINT '✓ nls_history table exists';
    ELSE
        THROW 50002, 'nls_history table was not created', 1;
    
    IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'nls_settings')
        PRINT '✓ nls_settings table exists';
    ELSE
        THROW 50003, 'nls_settings table was not created', 1;
    
    -- Verify constraints
    DECLARE @constraint_count INT;
    
    SELECT @constraint_count = COUNT(*)
    FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS 
    WHERE CONSTRAINT_NAME LIKE 'ck_nls_%';
    
    IF @constraint_count >= 10
        PRINT '✓ Check constraints created successfully (' + CAST(@constraint_count AS VARCHAR) + ' constraints)';
    ELSE
        THROW 50004, 'Not all check constraints were created', 1;
    
    -- Verify indexes
    DECLARE @index_count INT;
    
    SELECT @index_count = COUNT(*)
    FROM sys.indexes i
    INNER JOIN sys.tables t ON i.object_id = t.object_id
    WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
    AND i.name IS NOT NULL
    AND i.name LIKE 'idx_%';
    
    IF @index_count >= 10
        PRINT '✓ Performance indexes created successfully (' + CAST(@index_count AS VARCHAR) + ' indexes)';
    ELSE
        THROW 50005, 'Not all performance indexes were created', 1;
    
    -- Verify data insertion
    DECLARE @prompt_count INT, @setting_count INT;
    
    SELECT @prompt_count = COUNT(*) FROM nls_prompts WHERE module_type = 'NC';
    SELECT @setting_count = COUNT(*) FROM nls_settings;
    
    IF @prompt_count >= 1
        PRINT '✓ Default NC prompt inserted successfully';
    ELSE
        THROW 50006, 'Default NC prompt was not inserted', 1;
    
    IF @setting_count >= 10
        PRINT '✓ Default settings inserted successfully (' + CAST(@setting_count AS VARCHAR) + ' settings)';
    ELSE
        THROW 50007, 'Not all default settings were inserted', 1;
    
    -- =============================================================================
    -- 9. COMPLETION
    -- =============================================================================
    
    PRINT 'NLS Database Migration V1 completed successfully!';
    PRINT '';
    PRINT 'Summary:';
    PRINT '- Created 3 tables: nls_prompts, nls_history, nls_settings';
    PRINT '- Created ' + CAST(@constraint_count AS VARCHAR) + ' check constraints';
    PRINT '- Created ' + CAST(@index_count AS VARCHAR) + ' performance indexes';
    PRINT '- Inserted 1 default NC system prompt';
    PRINT '- Inserted ' + CAST(@setting_count AS VARCHAR) + ' configuration settings';
    PRINT '- All verification checks passed';
    
    -- Commit the transaction
    COMMIT TRANSACTION;
    PRINT 'Transaction committed successfully.';
    
END TRY
BEGIN CATCH
    -- Rollback on error
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;
        
    DECLARE @ErrorMessage NVARCHAR(4000), @ErrorSeverity INT, @ErrorState INT;
    SELECT 
        @ErrorMessage = ERROR_MESSAGE(),
        @ErrorSeverity = ERROR_SEVERITY(),
        @ErrorState = ERROR_STATE();
    
    PRINT 'Migration failed! Rolling back changes...';
    PRINT 'Error: ' + @ErrorMessage;
    
    RAISERROR (@ErrorMessage, @ErrorSeverity, @ErrorState);
END CATCH;

GO

-- =============================================================================
-- 10. POST-MIGRATION INFORMATION QUERIES
-- =============================================================================

PRINT '';
PRINT '=============================================================================';
PRINT 'POST-MIGRATION INFORMATION';
PRINT '=============================================================================';

-- Show table information
PRINT 'Table row counts:';
SELECT 
    'nls_prompts' as table_name,
    COUNT(*) as row_count
FROM nls_prompts
UNION ALL
SELECT 
    'nls_history' as table_name,
    COUNT(*) as row_count  
FROM nls_history
UNION ALL
SELECT 
    'nls_settings' as table_name,
    COUNT(*) as row_count
FROM nls_settings;

-- Show settings overview
PRINT '';
PRINT 'Configuration settings overview:';
SELECT 
    CASE WHEN module_type IS NULL THEN 'GLOBAL' ELSE module_type END as scope,
    COUNT(*) as setting_count
FROM nls_settings
GROUP BY module_type
ORDER BY module_type;

-- Show available modules in prompts
PRINT '';
PRINT 'Available modules with prompts:';
SELECT 
    module_type,
    COUNT(*) as prompt_count,
    SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) as active_prompts
FROM nls_prompts
GROUP BY module_type
ORDER BY module_type;

PRINT '';
PRINT 'NLS Database Migration V1 is now complete and ready for use!';
PRINT '=============================================================================';