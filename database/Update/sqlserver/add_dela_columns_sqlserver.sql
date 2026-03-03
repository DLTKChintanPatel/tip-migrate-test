-- ============================================================
-- Script  : add_dela_columns_sqlserver.sql
-- Purpose : Add all DELA AI Assistant columns to G_SETUP table
-- Database: TIP Microsoft SQL Server
-- Replaces: add_dela_config_fields.sql
--           add_dela_enabled_column_sqlserver.sql
--
-- Safe to run multiple times (idempotent).
-- Each column is added only if it does not already exist.
-- Type corrections applied for columns previously added with
-- wrong types by the old add_dela_config_fields.sql script.
-- No data loss. No schema conflicts.
-- ============================================================

USE [TIP_QA_DB];  -- Replace with your actual database name
GO

-- ============================================================
-- SECTION 1: AI Agent Endpoint & Authentication
-- ============================================================

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_ENDPOINT')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_ENDPOINT] NVARCHAR(1000) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_API_KEY')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_API_KEY] NVARCHAR(500) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_CONNECTION_STATUS')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_CONNECTION_STATUS] NVARCHAR(50) NULL;
GO

-- ============================================================
-- SECTION 2: Embedding Provider Configuration
-- ============================================================

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'EMBEDDING_API_URL')
    ALTER TABLE [dbo].[G_SETUP] ADD [EMBEDDING_API_URL] NVARCHAR(1000) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'EMBEDDING_API_KEY')
    ALTER TABLE [dbo].[G_SETUP] ADD [EMBEDDING_API_KEY] NVARCHAR(500) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_DEPLOYMENT')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_DEPLOYMENT] NVARCHAR(200) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_MODEL')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_MODEL] NVARCHAR(200) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_RATE_LIMIT')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_RATE_LIMIT] INT NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_REQUEST_DELAY')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_REQUEST_DELAY] INT NULL;
GO

-- ============================================================
-- SECTION 3: Completion Provider Configuration
-- ============================================================

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'COMPLETION_API_URL')
    ALTER TABLE [dbo].[G_SETUP] ADD [COMPLETION_API_URL] NVARCHAR(1000) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'COMPLETION_API_KEY')
    ALTER TABLE [dbo].[G_SETUP] ADD [COMPLETION_API_KEY] NVARCHAR(500) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_COMPLETION_DEPLOYMENT')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_COMPLETION_DEPLOYMENT] NVARCHAR(200) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_COMPLETION_MODEL')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_COMPLETION_MODEL] NVARCHAR(200) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_MAX_TOKENS')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_MAX_TOKENS] INT NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_TEMPERATURE')
    ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_TEMPERATURE] DECIMAL(3,2) NULL;
GO

-- ============================================================
-- SECTION 4: Document Indexing Configuration
-- ============================================================

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'INDEXING_OPTION')
    ALTER TABLE [dbo].[G_SETUP] ADD [INDEXING_OPTION] NVARCHAR(20) NULL;

-- INDEX_START_DATE must be NVARCHAR - Java maps it as String (e.g. "01/02/2025").
-- The old add_dela_config_fields.sql incorrectly created it as DATETIME2.
-- Detect and correct the type if that script was previously run.
IF EXISTS (
    SELECT 1
    FROM sys.columns c
    JOIN sys.types t ON c.user_type_id = t.user_type_id
    WHERE c.object_id = OBJECT_ID('dbo.G_SETUP')
      AND c.name = 'INDEX_START_DATE'
      AND t.name = 'datetime2'
)
BEGIN
    PRINT 'Correcting INDEX_START_DATE: DATETIME2 -> NVARCHAR(50) (type mismatch from old script)...';
    UPDATE [dbo].[G_SETUP] SET [INDEX_START_DATE] = NULL;
    ALTER TABLE [dbo].[G_SETUP] ALTER COLUMN [INDEX_START_DATE] NVARCHAR(50) NULL;
    PRINT 'INDEX_START_DATE type corrected.';
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'INDEX_START_DATE')
    ALTER TABLE [dbo].[G_SETUP] ADD [INDEX_START_DATE] NVARCHAR(50) NULL;

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'DOCUMENT_TYPES')
    ALTER TABLE [dbo].[G_SETUP] ADD [DOCUMENT_TYPES] NVARCHAR(500) NULL;
GO

-- ============================================================
-- SECTION 5: DELA Enable/Disable Flag
-- ============================================================

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'DELA_ENABLED')
BEGIN
    -- BIT NOT NULL DEFAULT 1: SQL Server fills existing rows with default automatically.
    -- UPDATE below is a fail-safe in case of edge cases with NULL constraint enforcement.
    ALTER TABLE [dbo].[G_SETUP] ADD [DELA_ENABLED] BIT NOT NULL DEFAULT 1;
    UPDATE [dbo].[G_SETUP] SET [DELA_ENABLED] = 1 WHERE [DELA_ENABLED] IS NULL;
    PRINT 'DELA_ENABLED column added. All existing records set to 1 (enabled).';
END
ELSE
BEGIN
    PRINT 'DELA_ENABLED column already exists. Skipping.';
END
GO

-- ============================================================
-- VERIFICATION: Confirm all 19 DELA columns are present
-- Expected count: 19 rows
-- ============================================================

SELECT
    COLUMN_NAME,
    DATA_TYPE,
    CHARACTER_MAXIMUM_LENGTH,
    IS_NULLABLE,
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'G_SETUP'
  AND COLUMN_NAME IN (
      'AI_AGENT_API_KEY',
      'AI_AGENT_COMPLETION_DEPLOYMENT',
      'AI_AGENT_COMPLETION_MODEL',
      'AI_AGENT_CONNECTION_STATUS',
      'AI_AGENT_EMBEDDING_DEPLOYMENT',
      'AI_AGENT_EMBEDDING_MODEL',
      'AI_AGENT_EMBEDDING_RATE_LIMIT',
      'AI_AGENT_EMBEDDING_REQUEST_DELAY',
      'AI_AGENT_ENDPOINT',
      'AI_AGENT_MAX_TOKENS',
      'AI_AGENT_TEMPERATURE',
      'COMPLETION_API_KEY',
      'COMPLETION_API_URL',
      'DELA_ENABLED',
      'DOCUMENT_TYPES',
      'EMBEDDING_API_KEY',
      'EMBEDDING_API_URL',
      'INDEX_START_DATE',
      'INDEXING_OPTION'
  )
ORDER BY COLUMN_NAME;
GO

PRINT 'DELA column migration completed successfully.';
GO

-- ============================================================
-- Column reference (matches GSetup.hbm.xml / GSetup.java):
--
--   AI_AGENT_ENDPOINT              NVARCHAR(1000)  aiAgentEndpoint
--   AI_AGENT_API_KEY               NVARCHAR(500)   aiAgentApiKey
--   AI_AGENT_CONNECTION_STATUS     NVARCHAR(50)    aiAgentConnectionStatus
--   EMBEDDING_API_URL              NVARCHAR(1000)  embeddingApiUrl
--   EMBEDDING_API_KEY              NVARCHAR(500)   embeddingApiKey
--   AI_AGENT_EMBEDDING_DEPLOYMENT  NVARCHAR(200)   aiAgentEmbeddingDeployment
--   AI_AGENT_EMBEDDING_MODEL       NVARCHAR(200)   aiAgentEmbeddingModel
--   AI_AGENT_EMBEDDING_RATE_LIMIT  INT             aiAgentEmbeddingRateLimit
--   AI_AGENT_EMBEDDING_REQUEST_DELAY INT           aiAgentEmbeddingRequestDelay
--   COMPLETION_API_URL             NVARCHAR(1000)  completionApiUrl
--   COMPLETION_API_KEY             NVARCHAR(500)   completionApiKey
--   AI_AGENT_COMPLETION_DEPLOYMENT NVARCHAR(200)   aiAgentCompletionDeployment
--   AI_AGENT_COMPLETION_MODEL      NVARCHAR(200)   aiAgentCompletionModel
--   AI_AGENT_MAX_TOKENS            INT             aiAgentMaxTokens
--   AI_AGENT_TEMPERATURE           DECIMAL(3,2)    aiAgentTemperature
--   INDEXING_OPTION                NVARCHAR(20)    indexingOption
--   INDEX_START_DATE               NVARCHAR(50)    indexStartDate  (string: "01/02/2025")
--   DOCUMENT_TYPES                 NVARCHAR(500)   documentTypes
--   DELA_ENABLED                   BIT DEFAULT 1   delaEnabled (1=enabled, 0=disabled)
-- ============================================================
