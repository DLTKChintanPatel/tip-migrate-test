-- ======================================================================
-- Smart Search Database Migration Script
-- Natural Language Search (NLS) Tables for TIP Application
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- Description: Creates NLS tables for Smart Search functionality
-- ======================================================================

PRINT 'Creating Natural Language Search (NLS) tables...'

-- ======================================================================
-- NLS_PROMPTS Table - Stores AI system prompts for different modules
-- ======================================================================
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_PROMPTS' AND xtype='U')
BEGIN
    PRINT 'Creating NLS_PROMPTS table...'
    
    CREATE TABLE [dbo].[NLS_PROMPTS] (
        [PROMPT_ID] BIGINT IDENTITY(1,1) NOT NULL,
        [MODULE_TYPE] VARCHAR(10) NOT NULL,
        [PROMPT_TEXT] NVARCHAR(MAX) NOT NULL,
        [IS_ACTIVE] BIT DEFAULT 1 NOT NULL,
        [CREATED_AT] DATETIME2 DEFAULT GETDATE() NOT NULL,
        [CREATED_BY] BIGINT NULL,
        [MODIFIED_AT] DATETIME2 NULL,
        [MODIFIED_BY] BIGINT NULL,
        [NLS_PROMPTS_PK] BIGINT NOT NULL,
        
        CONSTRAINT [PK_NLS_PROMPTS] PRIMARY KEY CLUSTERED ([PROMPT_ID] ASC),
        CONSTRAINT [UK_NLS_PROMPTS_PK] UNIQUE NONCLUSTERED ([NLS_PROMPTS_PK] ASC),
        CONSTRAINT [CK_NLS_PROMPTS_MODULE_TYPE] CHECK ([MODULE_TYPE] IN (
            'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
        ))
    )
    
    PRINT 'NLS_PROMPTS table created successfully.'
END
ELSE
    PRINT 'NLS_PROMPTS table already exists.'

-- ======================================================================
-- NLS_HISTORY Table - Stores user query history and AI interactions
-- ======================================================================
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_HISTORY' AND xtype='U')
BEGIN
    PRINT 'Creating NLS_HISTORY table...'
    
    CREATE TABLE [dbo].[NLS_HISTORY] (
        [HISTORY_ID] BIGINT IDENTITY(1,1) NOT NULL,
        [USER_ID] BIGINT NOT NULL,
        [MODULE_TYPE] VARCHAR(10) NOT NULL,
        [QUESTION] NVARCHAR(MAX) NOT NULL,
        [QUESTION_HASH] VARCHAR(64) NOT NULL,
        [QUERY_PARAMS] NVARCHAR(MAX) NULL,
        [LOG_DATE] DATETIME2 DEFAULT GETDATE() NOT NULL,
        [AI_MODEL] VARCHAR(50) NULL,
        [PROMPT_TOKENS] INT NULL,
        [COMPLETION_TOKENS] INT NULL,
        [COST] DECIMAL(10,4) NULL,
        [BUSINESS_UNIT] VARCHAR(10) NULL,
        [NLS_HISTORY_PK] BIGINT NOT NULL,
        
        CONSTRAINT [PK_NLS_HISTORY] PRIMARY KEY CLUSTERED ([HISTORY_ID] ASC),
        CONSTRAINT [UK_NLS_HISTORY_PK] UNIQUE NONCLUSTERED ([NLS_HISTORY_PK] ASC),
        CONSTRAINT [CK_NLS_HISTORY_MODULE_TYPE] CHECK ([MODULE_TYPE] IN (
            'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
        ))
    )
    
    PRINT 'NLS_HISTORY table created successfully.'
END
ELSE
    PRINT 'NLS_HISTORY table already exists.'

-- ======================================================================
-- NLS_SETTINGS Table - Configuration settings for AI and system behavior
-- ======================================================================
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='NLS_SETTINGS' AND xtype='U')
BEGIN
    PRINT 'Creating NLS_SETTINGS table...'
    
    CREATE TABLE [dbo].[NLS_SETTINGS] (
        [SETTING_ID] BIGINT IDENTITY(1,1) NOT NULL,
        [NAME] VARCHAR(100) NOT NULL,
        [VALUE] NVARCHAR(MAX) NOT NULL,
        [MODULE_TYPE] VARCHAR(10) NULL, -- NULL for global settings
        [DESCRIPTION] NVARCHAR(500) NULL,
        [MODIFIED_AT] DATETIME2 DEFAULT GETDATE() NOT NULL,
        [MODIFIED_BY] BIGINT NULL,
        [NLS_SETTINGS_PK] BIGINT NOT NULL,
        
        CONSTRAINT [PK_NLS_SETTINGS] PRIMARY KEY CLUSTERED ([SETTING_ID] ASC),
        CONSTRAINT [UK_NLS_SETTINGS_PK] UNIQUE NONCLUSTERED ([NLS_SETTINGS_PK] ASC),
        CONSTRAINT [UK_NLS_SETTINGS_NAME_MODULE] UNIQUE NONCLUSTERED ([NAME] ASC, [MODULE_TYPE] ASC),
        CONSTRAINT [CK_NLS_SETTINGS_MODULE_TYPE] CHECK ([MODULE_TYPE] IS NULL OR [MODULE_TYPE] IN (
            'NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI'
        ))
    )
    
    PRINT 'NLS_SETTINGS table created successfully.'
END
ELSE
    PRINT 'NLS_SETTINGS table already exists.'

-- ======================================================================
-- Create Performance Indexes
-- ======================================================================
PRINT 'Creating performance indexes...'

-- NLS_PROMPTS indexes
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_PROMPTS_MODULE_ACTIVE')
    CREATE INDEX [IDX_NLS_PROMPTS_MODULE_ACTIVE] ON [dbo].[NLS_PROMPTS]([MODULE_TYPE] ASC, [IS_ACTIVE] ASC)

-- NLS_HISTORY indexes
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_HISTORY_USER_MODULE')
    CREATE INDEX [IDX_NLS_HISTORY_USER_MODULE] ON [dbo].[NLS_HISTORY]([USER_ID] ASC, [MODULE_TYPE] ASC)

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_HISTORY_HASH')
    CREATE INDEX [IDX_NLS_HISTORY_HASH] ON [dbo].[NLS_HISTORY]([QUESTION_HASH] ASC)

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_HISTORY_DATE')
    CREATE INDEX [IDX_NLS_HISTORY_DATE] ON [dbo].[NLS_HISTORY]([LOG_DATE] DESC)

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_HISTORY_USER_HASH_MODULE')
    CREATE INDEX [IDX_NLS_HISTORY_USER_HASH_MODULE] ON [dbo].[NLS_HISTORY]([USER_ID] ASC, [QUESTION_HASH] ASC, [MODULE_TYPE] ASC)

-- NLS_SETTINGS indexes
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_SETTINGS_NAME')
    CREATE INDEX [IDX_NLS_SETTINGS_NAME] ON [dbo].[NLS_SETTINGS]([NAME] ASC)

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name='IDX_NLS_SETTINGS_MODULE')
    CREATE INDEX [IDX_NLS_SETTINGS_MODULE] ON [dbo].[NLS_SETTINGS]([MODULE_TYPE] ASC)

PRINT 'Performance indexes created successfully.'

-- ======================================================================
-- Insert default NC system prompt
-- ======================================================================
PRINT 'Inserting default NC system prompt...'

-- Get next PK value for NLS_PROMPTS
DECLARE @NextPromptPK BIGINT
IF EXISTS (SELECT * FROM [dbo].[Z_NEXT_ID] WHERE [TABLE_NAME] = 'NLS_PROMPTS')
BEGIN
    SELECT @NextPromptPK = [NEXT_ID] FROM [dbo].[Z_NEXT_ID] WHERE [TABLE_NAME] = 'NLS_PROMPTS'
    UPDATE [dbo].[Z_NEXT_ID] SET [NEXT_ID] = [NEXT_ID] + 1 WHERE [TABLE_NAME] = 'NLS_PROMPTS'
END
ELSE
BEGIN
    SET @NextPromptPK = 1
    INSERT INTO [dbo].[Z_NEXT_ID] ([TABLE_NAME], [FIELD_NAME], [NEXT_ID], [BUSINESS_UNIT], [Z_NEXT_ID_PK])
    VALUES ('NLS_PROMPTS', 'PROMPT_ID', 2, 'PRD', (SELECT ISNULL(MAX([Z_NEXT_ID_PK]), 0) + 1 FROM [dbo].[Z_NEXT_ID]))
END

-- Insert NC system prompt if it doesn't exist
IF NOT EXISTS (SELECT * FROM [dbo].[NLS_PROMPTS] WHERE [MODULE_TYPE] = 'NC' AND [IS_ACTIVE] = 1)
BEGIN
    SET IDENTITY_INSERT [dbo].[NLS_PROMPTS] ON
    
    INSERT INTO [dbo].[NLS_PROMPTS] (
        [PROMPT_ID], [MODULE_TYPE], [PROMPT_TEXT], [IS_ACTIVE], [CREATED_AT], [CREATED_BY], [NLS_PROMPTS_PK]
    ) VALUES (
        @NextPromptPK,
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
        1,
        @NextPromptPK
    )
    
    SET IDENTITY_INSERT [dbo].[NLS_PROMPTS] OFF
    
    PRINT 'Default NC system prompt inserted successfully.'
END
ELSE
    PRINT 'Default NC system prompt already exists.'

-- ======================================================================
-- Insert default global settings
-- ======================================================================
PRINT 'Inserting default global settings...'

-- Get next PK values for NLS_SETTINGS
DECLARE @NextSettingPK BIGINT
IF EXISTS (SELECT * FROM [dbo].[Z_NEXT_ID] WHERE [TABLE_NAME] = 'NLS_SETTINGS')
BEGIN
    SELECT @NextSettingPK = [NEXT_ID] FROM [dbo].[Z_NEXT_ID] WHERE [TABLE_NAME] = 'NLS_SETTINGS'
END
ELSE
BEGIN
    SET @NextSettingPK = 1
    INSERT INTO [dbo].[Z_NEXT_ID] ([TABLE_NAME], [FIELD_NAME], [NEXT_ID], [BUSINESS_UNIT], [Z_NEXT_ID_PK])
    VALUES ('NLS_SETTINGS', 'SETTING_ID', 1, 'PRD', (SELECT ISNULL(MAX([Z_NEXT_ID_PK]), 0) + 1 FROM [dbo].[Z_NEXT_ID]))
END

-- Helper table for settings
DECLARE @SettingsTable TABLE (
    [NAME] VARCHAR(100),
    [VALUE] NVARCHAR(MAX),
    [DESCRIPTION] NVARCHAR(500)
)

INSERT INTO @SettingsTable ([NAME], [VALUE], [DESCRIPTION]) VALUES
('ai.max_tokens', '1000', 'Maximum tokens for AI responses'),
('ai.temperature', '0.7', 'AI response temperature setting'),
('ai.model', 'gpt-4', 'AI model to use for natural language processing'),
('cache.enabled', 'true', 'Enable query result caching'),
('cache.ttl_hours', '24', 'Cache time-to-live in hours'),
('security.max_query_length', '500', 'Maximum natural language query length'),
('security.enable_validation', 'true', 'Enable security validation for AI responses'),
('rate_limit.queries_per_hour', '100', 'Maximum queries per user per hour'),
('rate_limit.enabled', 'true', 'Enable rate limiting'),
('audit.log_all_queries', 'true', 'Log all natural language queries for audit')

-- Insert settings that don't exist
DECLARE @SettingName VARCHAR(100), @SettingValue NVARCHAR(MAX), @SettingDesc NVARCHAR(500)

DECLARE settings_cursor CURSOR FOR 
SELECT [NAME], [VALUE], [DESCRIPTION] FROM @SettingsTable

OPEN settings_cursor
FETCH NEXT FROM settings_cursor INTO @SettingName, @SettingValue, @SettingDesc

WHILE @@FETCH_STATUS = 0
BEGIN
    IF NOT EXISTS (SELECT * FROM [dbo].[NLS_SETTINGS] WHERE [NAME] = @SettingName AND [MODULE_TYPE] IS NULL)
    BEGIN
        SET IDENTITY_INSERT [dbo].[NLS_SETTINGS] ON
        
        INSERT INTO [dbo].[NLS_SETTINGS] (
            [SETTING_ID], [NAME], [VALUE], [MODULE_TYPE], [DESCRIPTION], [MODIFIED_AT], [MODIFIED_BY], [NLS_SETTINGS_PK]
        ) VALUES (
            @NextSettingPK, @SettingName, @SettingValue, NULL, @SettingDesc, GETDATE(), 1, @NextSettingPK
        )
        
        SET IDENTITY_INSERT [dbo].[NLS_SETTINGS] OFF
        
        -- Update next ID
        SET @NextSettingPK = @NextSettingPK + 1
        UPDATE [dbo].[Z_NEXT_ID] SET [NEXT_ID] = @NextSettingPK WHERE [TABLE_NAME] = 'NLS_SETTINGS'
        
        PRINT 'Inserted setting: ' + @SettingName
    END
    
    FETCH NEXT FROM settings_cursor INTO @SettingName, @SettingValue, @SettingDesc
END

CLOSE settings_cursor
DEALLOCATE settings_cursor

PRINT 'Default global settings inserted successfully.'

-- ======================================================================
-- Grant permissions (if needed)
-- ======================================================================
PRINT 'Setting up permissions...'

-- Grant SELECT, INSERT, UPDATE, DELETE permissions to application roles
-- Note: Adjust these based on your actual security model
IF EXISTS (SELECT * FROM sys.database_principals WHERE name = 'tip_app_role' AND type = 'R')
BEGIN
    GRANT SELECT, INSERT, UPDATE, DELETE ON [dbo].[NLS_PROMPTS] TO [tip_app_role]
    GRANT SELECT, INSERT, UPDATE, DELETE ON [dbo].[NLS_HISTORY] TO [tip_app_role]
    GRANT SELECT, INSERT, UPDATE, DELETE ON [dbo].[NLS_SETTINGS] TO [tip_app_role]
    PRINT 'Permissions granted to tip_app_role.'
END

-- ======================================================================
-- Final validation
-- ======================================================================
PRINT 'Performing final validation...'

-- Verify all tables exist
IF EXISTS (SELECT * FROM sysobjects WHERE name='NLS_PROMPTS' AND xtype='U') AND
   EXISTS (SELECT * FROM sysobjects WHERE name='NLS_HISTORY' AND xtype='U') AND
   EXISTS (SELECT * FROM sysobjects WHERE name='NLS_SETTINGS' AND xtype='U')
BEGIN
    PRINT 'All NLS tables created successfully.'
    
    -- Display record counts
    DECLARE @PromptsCount INT, @HistoryCount INT, @SettingsCount INT
    SELECT @PromptsCount = COUNT(*) FROM [dbo].[NLS_PROMPTS]
    SELECT @HistoryCount = COUNT(*) FROM [dbo].[NLS_HISTORY]
    SELECT @SettingsCount = COUNT(*) FROM [dbo].[NLS_SETTINGS]
    
    PRINT 'NLS_PROMPTS records: ' + CAST(@PromptsCount AS VARCHAR(10))
    PRINT 'NLS_HISTORY records: ' + CAST(@HistoryCount AS VARCHAR(10))
    PRINT 'NLS_SETTINGS records: ' + CAST(@SettingsCount AS VARCHAR(10))
END
ELSE
    PRINT 'ERROR: One or more NLS tables failed to create!'

PRINT 'Natural Language Search (NLS) database migration completed.'
PRINT '======================================================================'