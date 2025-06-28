-- ======================================================================
-- NLS Test Data Insertion Script
-- Inserts sample data for testing NLS functionality
-- Version: 1.0
-- Author: Agent 1 - Database Architecture Agent
-- ======================================================================

PRINT 'Inserting NLS test data...'

-- ======================================================================
-- Test Prompts for Different Modules
-- ======================================================================
PRINT 'Inserting test prompts...'

-- Get next PK values
DECLARE @NextPromptPK BIGINT
SELECT @NextPromptPK = ISNULL(MAX(NLS_PROMPTS_PK), 0) + 1000 FROM NLS_PROMPTS

-- IP Module Prompt
IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE MODULE_TYPE = 'IP' AND IS_ACTIVE = 1)
BEGIN
    SET IDENTITY_INSERT NLS_PROMPTS ON
    
    INSERT INTO NLS_PROMPTS (PROMPT_ID, MODULE_TYPE, PROMPT_TEXT, IS_ACTIVE, CREATED_AT, CREATED_BY, NLS_PROMPTS_PK)
    VALUES (@NextPromptPK, 'IP', 
    N'You are an AI assistant that translates natural language queries about inspection process (IP) records into structured query parameters for the TIP system.

### Available Query Fields:
- Inspection Number (ipNumber): Human-readable inspection number
- Status (ipStatus): Status of the inspection (NEW, INP, CLS, etc.)
- Part Number (ip_pn): Part number being inspected
- Inspector (ipInspector): Person performing the inspection
- Date Created (ip_date_creat): Date when inspection was created
- Due Date (dueDate): Due date for the inspection
- Work Order (workOrder): Associated work order
- Operation Code (operationCode): Operation being inspected
- Result (ipResult): Pass/Fail result

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "ipStatus": "NEW",
  "ipInspector": "jsmith"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
    1, GETDATE(), 1, @NextPromptPK)
    
    SET IDENTITY_INSERT NLS_PROMPTS OFF
    SET @NextPromptPK = @NextPromptPK + 1
    
    PRINT 'IP module prompt inserted'
END

-- DM Module Prompt  
IF NOT EXISTS (SELECT * FROM NLS_PROMPTS WHERE MODULE_TYPE = 'DM' AND IS_ACTIVE = 1)
BEGIN
    SET IDENTITY_INSERT NLS_PROMPTS ON
    
    INSERT INTO NLS_PROMPTS (PROMPT_ID, MODULE_TYPE, PROMPT_TEXT, IS_ACTIVE, CREATED_AT, CREATED_BY, NLS_PROMPTS_PK)
    VALUES (@NextPromptPK, 'DM', 
    N'You are an AI assistant that translates natural language queries about document management (DM) records into structured query parameters for the TIP system.

### Available Query Fields:
- Document Number (dmNumber): Document identifier
- Document Type (dmType): Type of document
- Status (dmStatus): Document status (DRAFT, APPROVED, OBSOLETE)
- Author (dmAuthor): Document author
- Title (dmTitle): Document title
- Created Date (dm_date_creat): Creation date
- Modified Date (dm_date_mod): Last modification date

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "dmStatus": "APPROVED",
  "dmType": "PROCEDURE"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
    1, GETDATE(), 1, @NextPromptPK)
    
    SET IDENTITY_INSERT NLS_PROMPTS OFF
    SET @NextPromptPK = @NextPromptPK + 1
    
    PRINT 'DM module prompt inserted'
END

-- ======================================================================
-- Test History Records
-- ======================================================================
PRINT 'Inserting test history records...'

DECLARE @NextHistoryPK BIGINT
SELECT @NextHistoryPK = ISNULL(MAX(NLS_HISTORY_PK), 0) + 1000 FROM NLS_HISTORY

-- Sample NC queries
DECLARE @TestQueries TABLE (
    UserID BIGINT,
    ModuleType VARCHAR(10),
    Question NVARCHAR(MAX),
    QueryParams NVARCHAR(MAX),
    BusinessUnit VARCHAR(10)
)

INSERT INTO @TestQueries VALUES
(1, 'NC', 'Show me all high priority NCs created last week', '{"ncPriority": "HIGH", "nc_date_creat": {"operator": ">=", "value": "LAST_WEEK"}}', 'PRD'),
(1, 'NC', 'Find NCs assigned to jsmith with status NEW', '{"ncWhoResp": "jsmith", "ncStatus": "NEW"}', 'PRD'),
(2, 'NC', 'What NCs are there for part number A12345?', '{"nc_pn": "A12345"}', 'PRD'),
(2, 'NC', 'Show open NCs with due date in the next 3 days', '{"ncStatus": {"operator": "!=", "value": "CLS"}, "dueDate": {"operator": "<=", "value": "TODAY+3"}}', 'PRD'),
(3, 'NC', 'Find all NCs with traceability information', '{"showTrace": true}', 'PRD'),
(1, 'IP', 'Show me failed inspections from yesterday', '{"ipResult": "FAIL", "ip_date_creat": {"operator": "=", "value": "YESTERDAY"}}', 'PRD'),
(2, 'IP', 'Find inspections for part ABC123', '{"ip_pn": "ABC123"}', 'PRD'),
(3, 'DM', 'Show approved procedures modified this week', '{"dmStatus": "APPROVED", "dmType": "PROCEDURE", "dm_date_mod": {"operator": ">=", "value": "THIS_WEEK"}}', 'PRD')

DECLARE @UserID BIGINT, @ModuleType VARCHAR(10), @Question NVARCHAR(MAX), @QueryParams NVARCHAR(MAX), @BU VARCHAR(10)
DECLARE @QuestionHash VARCHAR(64)

DECLARE test_cursor CURSOR FOR 
SELECT UserID, ModuleType, Question, QueryParams, BusinessUnit FROM @TestQueries

OPEN test_cursor
FETCH NEXT FROM test_cursor INTO @UserID, @ModuleType, @Question, @QueryParams, @BU

WHILE @@FETCH_STATUS = 0
BEGIN
    SET @QuestionHash = CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', @Question), 2)
    
    IF NOT EXISTS (SELECT * FROM NLS_HISTORY WHERE QUESTION_HASH = @QuestionHash)
    BEGIN
        SET IDENTITY_INSERT NLS_HISTORY ON
        
        INSERT INTO NLS_HISTORY (
            HISTORY_ID, USER_ID, MODULE_TYPE, QUESTION, QUESTION_HASH, 
            QUERY_PARAMS, LOG_DATE, AI_MODEL, PROMPT_TOKENS, COMPLETION_TOKENS, 
            COST, BUSINESS_UNIT, NLS_HISTORY_PK
        ) VALUES (
            @NextHistoryPK, @UserID, @ModuleType, @Question, @QuestionHash,
            @QueryParams, DATEADD(MINUTE, -(@NextHistoryPK - 1000), GETDATE()),
            'gpt-4', 150, 75, 0.004, @BU, @NextHistoryPK
        )
        
        SET IDENTITY_INSERT NLS_HISTORY OFF
        SET @NextHistoryPK = @NextHistoryPK + 1
    END
    
    FETCH NEXT FROM test_cursor INTO @UserID, @ModuleType, @Question, @QueryParams, @BU
END

CLOSE test_cursor
DEALLOCATE test_cursor

PRINT 'Test history records inserted'

-- ======================================================================
-- Test Settings for Different Modules
-- ======================================================================
PRINT 'Inserting test module-specific settings...'

DECLARE @NextSettingPK BIGINT
SELECT @NextSettingPK = ISNULL(MAX(NLS_SETTINGS_PK), 0) + 1000 FROM NLS_SETTINGS

-- Module-specific settings
DECLARE @ModuleSettings TABLE (
    Name VARCHAR(100),
    Value NVARCHAR(MAX),
    ModuleType VARCHAR(10),
    Description NVARCHAR(500)
)

INSERT INTO @ModuleSettings VALUES
('ai.max_tokens', '800', 'NC', 'Max tokens for NC module (lower for simpler queries)'),
('ai.temperature', '0.5', 'NC', 'Lower temperature for more consistent NC responses'),
('cache.ttl_hours', '48', 'NC', 'Longer cache for NC queries (more stable)'),
('ai.max_tokens', '1200', 'IP', 'Higher tokens for IP module (more complex queries)'),
('ai.temperature', '0.8', 'IP', 'Higher temperature for more flexible IP responses'),
('rate_limit.queries_per_hour', '200', 'IP', 'Higher rate limit for IP module'),
('ai.max_tokens', '600', 'DM', 'Lower tokens for DM module (simpler document queries)'),
('search.default_sort', 'dm_date_mod DESC', 'DM', 'Default sort for document searches')

DECLARE @SettingName VARCHAR(100), @SettingValue NVARCHAR(MAX), @SettingModule VARCHAR(10), @SettingDesc NVARCHAR(500)

DECLARE settings_cursor CURSOR FOR 
SELECT Name, Value, ModuleType, Description FROM @ModuleSettings

OPEN settings_cursor
FETCH NEXT FROM settings_cursor INTO @SettingName, @SettingValue, @SettingModule, @SettingDesc

WHILE @@FETCH_STATUS = 0
BEGIN
    IF NOT EXISTS (SELECT * FROM NLS_SETTINGS WHERE NAME = @SettingName AND MODULE_TYPE = @SettingModule)
    BEGIN
        SET IDENTITY_INSERT NLS_SETTINGS ON
        
        INSERT INTO NLS_SETTINGS (
            SETTING_ID, NAME, VALUE, MODULE_TYPE, DESCRIPTION, 
            MODIFIED_AT, MODIFIED_BY, NLS_SETTINGS_PK
        ) VALUES (
            @NextSettingPK, @SettingName, @SettingValue, @SettingModule, @SettingDesc,
            GETDATE(), 1, @NextSettingPK
        )
        
        SET IDENTITY_INSERT NLS_SETTINGS OFF
        SET @NextSettingPK = @NextSettingPK + 1
    END
    
    FETCH NEXT FROM settings_cursor INTO @SettingName, @SettingValue, @SettingModule, @SettingDesc
END

CLOSE settings_cursor
DEALLOCATE settings_cursor

PRINT 'Module-specific settings inserted'

-- ======================================================================
-- Update Z_NEXT_ID tables
-- ======================================================================
PRINT 'Updating Z_NEXT_ID values...'

UPDATE Z_NEXT_ID SET NEXT_ID = @NextPromptPK WHERE TABLE_NAME = 'NLS_PROMPTS'
UPDATE Z_NEXT_ID SET NEXT_ID = @NextHistoryPK WHERE TABLE_NAME = 'NLS_HISTORY'
UPDATE Z_NEXT_ID SET NEXT_ID = @NextSettingPK WHERE TABLE_NAME = 'NLS_SETTINGS'

-- Add Z_NEXT_ID entry for NLS_HISTORY if it doesn't exist
IF NOT EXISTS (SELECT * FROM Z_NEXT_ID WHERE TABLE_NAME = 'NLS_HISTORY')
BEGIN
    INSERT INTO Z_NEXT_ID (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT, Z_NEXT_ID_PK)
    VALUES ('NLS_HISTORY', 'HISTORY_ID', @NextHistoryPK, 'PRD', 
            (SELECT ISNULL(MAX(Z_NEXT_ID_PK), 0) + 1 FROM Z_NEXT_ID))
END

PRINT 'Z_NEXT_ID values updated'

-- ======================================================================
-- Verify test data insertion
-- ======================================================================
PRINT ''
PRINT 'Test data insertion summary:'
PRINT '----------------------------'

DECLARE @PromptsCount INT, @HistoryCount INT, @SettingsCount INT

SELECT @PromptsCount = COUNT(*) FROM NLS_PROMPTS
SELECT @HistoryCount = COUNT(*) FROM NLS_HISTORY  
SELECT @SettingsCount = COUNT(*) FROM NLS_SETTINGS

PRINT 'Total NLS_PROMPTS records: ' + CAST(@PromptsCount AS VARCHAR(10))
PRINT 'Total NLS_HISTORY records: ' + CAST(@HistoryCount AS VARCHAR(10))
PRINT 'Total NLS_SETTINGS records: ' + CAST(@SettingsCount AS VARCHAR(10))

-- Show module distribution
PRINT ''
PRINT 'Prompts by module:'
SELECT MODULE_TYPE, COUNT(*) as PromptCount, SUM(CASE WHEN IS_ACTIVE = 1 THEN 1 ELSE 0 END) as ActiveCount
FROM NLS_PROMPTS
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

PRINT ''
PRINT 'History by module:'
SELECT MODULE_TYPE, COUNT(*) as QueryCount, COUNT(DISTINCT USER_ID) as UniqueUsers
FROM NLS_HISTORY
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

PRINT ''
PRINT 'Settings by module:'
SELECT 
    CASE WHEN MODULE_TYPE IS NULL THEN 'GLOBAL' ELSE MODULE_TYPE END as SettingScope,
    COUNT(*) as SettingCount
FROM NLS_SETTINGS
GROUP BY MODULE_TYPE
ORDER BY MODULE_TYPE

PRINT ''
PRINT 'Test data insertion completed successfully!'
PRINT '========================================'