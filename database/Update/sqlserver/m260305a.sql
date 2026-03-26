/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2288695
      desc: Add all DELA AI Assistant columns to G_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260305a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	-- G_SETUP: AI Agent Endpoint & Authentication --
	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_ENDPOINT')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_ENDPOINT] NVARCHAR(1000) NULL;
	  PRINT 'Column AI_AGENT_ENDPOINT added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_ENDPOINT already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_API_KEY')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_API_KEY] NVARCHAR(500) NULL;
	  PRINT 'Column AI_AGENT_API_KEY added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_API_KEY already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_CONNECTION_STATUS')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_CONNECTION_STATUS] NVARCHAR(50) NULL;
	  PRINT 'Column AI_AGENT_CONNECTION_STATUS added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_CONNECTION_STATUS already exists in G_SETUP'
	end;

	-- G_SETUP: Embedding Provider Configuration --
	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'EMBEDDING_API_URL')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [EMBEDDING_API_URL] NVARCHAR(1000) NULL;
	  PRINT 'Column EMBEDDING_API_URL added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column EMBEDDING_API_URL already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'EMBEDDING_API_KEY')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [EMBEDDING_API_KEY] NVARCHAR(500) NULL;
	  PRINT 'Column EMBEDDING_API_KEY added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column EMBEDDING_API_KEY already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_DEPLOYMENT')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_DEPLOYMENT] NVARCHAR(200) NULL;
	  PRINT 'Column AI_AGENT_EMBEDDING_DEPLOYMENT added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_EMBEDDING_DEPLOYMENT already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_MODEL')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_MODEL] NVARCHAR(200) NULL;
	  PRINT 'Column AI_AGENT_EMBEDDING_MODEL added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_EMBEDDING_MODEL already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_RATE_LIMIT')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_RATE_LIMIT] INT NULL;
	  PRINT 'Column AI_AGENT_EMBEDDING_RATE_LIMIT added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_EMBEDDING_RATE_LIMIT already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_EMBEDDING_REQUEST_DELAY')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_EMBEDDING_REQUEST_DELAY] INT NULL;
	  PRINT 'Column AI_AGENT_EMBEDDING_REQUEST_DELAY added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_EMBEDDING_REQUEST_DELAY already exists in G_SETUP'
	end;

	-- G_SETUP: Completion Provider Configuration --
	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'COMPLETION_API_URL')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [COMPLETION_API_URL] NVARCHAR(1000) NULL;
	  PRINT 'Column COMPLETION_API_URL added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column COMPLETION_API_URL already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'COMPLETION_API_KEY')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [COMPLETION_API_KEY] NVARCHAR(500) NULL;
	  PRINT 'Column COMPLETION_API_KEY added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column COMPLETION_API_KEY already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_COMPLETION_DEPLOYMENT')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_COMPLETION_DEPLOYMENT] NVARCHAR(200) NULL;
	  PRINT 'Column AI_AGENT_COMPLETION_DEPLOYMENT added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_COMPLETION_DEPLOYMENT already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_COMPLETION_MODEL')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_COMPLETION_MODEL] NVARCHAR(200) NULL;
	  PRINT 'Column AI_AGENT_COMPLETION_MODEL added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_COMPLETION_MODEL already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_MAX_TOKENS')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_MAX_TOKENS] INT NULL;
	  PRINT 'Column AI_AGENT_MAX_TOKENS added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_MAX_TOKENS already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'AI_AGENT_TEMPERATURE')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [AI_AGENT_TEMPERATURE] DECIMAL(3,2) NULL;
	  PRINT 'Column AI_AGENT_TEMPERATURE added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_TEMPERATURE already exists in G_SETUP'
	end;

	-- G_SETUP: Document Indexing Configuration --
	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'INDEXING_OPTION')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [INDEXING_OPTION] NVARCHAR(20) NULL;
	  PRINT 'Column INDEXING_OPTION added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column INDEXING_OPTION already exists in G_SETUP'
	end;

	-- INDEX_START_DATE must be NVARCHAR - Java maps it as String (e.g. "01/02/2025").
	-- Detect and correct the type if a previous script created it as DATETIME2.
	IF EXISTS (
	    SELECT 1
	    FROM sys.columns c
	    JOIN sys.types t ON c.user_type_id = t.user_type_id
	    WHERE c.object_id = OBJECT_ID('dbo.G_SETUP')
	      AND c.name = 'INDEX_START_DATE'
	      AND t.name = 'datetime2'
	)
	begin
	  PRINT 'Correcting INDEX_START_DATE: DATETIME2 -> NVARCHAR(50) (type mismatch from old script)'
	  EXEC sp_executesql N'UPDATE [dbo].[G_SETUP] SET [INDEX_START_DATE] = NULL';
	  ALTER TABLE [dbo].[G_SETUP] ALTER COLUMN [INDEX_START_DATE] NVARCHAR(50) NULL;
	  PRINT 'INDEX_START_DATE type corrected'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'INDEX_START_DATE')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [INDEX_START_DATE] NVARCHAR(50) NULL;
	  PRINT 'Column INDEX_START_DATE added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column INDEX_START_DATE already exists in G_SETUP'
	end;

	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'DOCUMENT_TYPES')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [DOCUMENT_TYPES] NVARCHAR(500) NULL;
	  PRINT 'Column DOCUMENT_TYPES added to G_SETUP'
	end
	else
	begin
	  PRINT 'Column DOCUMENT_TYPES already exists in G_SETUP'
	end;

	-- G_SETUP: DELA Enable/Disable Flag --
	-- BIT NOT NULL DEFAULT 0: DELA is opt-in — admin must explicitly enable after configuring Python + AI keys
	-- UPDATE below (via dynamic SQL) is a fail-safe for edge cases with NULL constraint enforcement.
	IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_SETUP') AND name = 'DELA_ENABLED')
	begin
	  ALTER TABLE [dbo].[G_SETUP] ADD [DELA_ENABLED] BIT NOT NULL DEFAULT 0;
	  EXEC sp_executesql N'UPDATE [dbo].[G_SETUP] SET [DELA_ENABLED] = 0 WHERE [DELA_ENABLED] IS NULL';
	  PRINT 'Column DELA_ENABLED added to G_SETUP, all existing records set to 0 (disabled)'
	end
	else
	begin
	  PRINT 'Column DELA_ENABLED already exists in G_SETUP'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
