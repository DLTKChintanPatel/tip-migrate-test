/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/18/2026
  versions: 10.20
     issue: 2623572
      desc: Alter AI_AGENT_EMBEDDING_RATE_LIMIT and AI_AGENT_MAX_TOKENS columns
            from INT to NUMERIC(19,0) in G_SETUP to support values exceeding INT range
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260318a'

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

	-- G_SETUP: Widen AI_AGENT_EMBEDDING_RATE_LIMIT from INT to NUMERIC(19,0) --
	IF EXISTS (
	    SELECT 1 FROM sys.columns c
	    JOIN sys.types t ON c.user_type_id = t.user_type_id
	    WHERE c.object_id = OBJECT_ID('G_SETUP')
	      AND c.name = 'AI_AGENT_EMBEDDING_RATE_LIMIT'
	      AND t.name = 'int'
	)
	begin
	  ALTER TABLE G_SETUP ALTER COLUMN AI_AGENT_EMBEDDING_RATE_LIMIT NUMERIC(19,0) NULL;
	  PRINT 'Column AI_AGENT_EMBEDDING_RATE_LIMIT changed from INT to NUMERIC(19,0) in G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_EMBEDDING_RATE_LIMIT already NUMERIC(19,0) in G_SETUP'
	end;

	-- G_SETUP: Widen AI_AGENT_MAX_TOKENS from INT to NUMERIC(19,0) --
	IF EXISTS (
	    SELECT 1 FROM sys.columns c
	    JOIN sys.types t ON c.user_type_id = t.user_type_id
	    WHERE c.object_id = OBJECT_ID('G_SETUP')
	      AND c.name = 'AI_AGENT_MAX_TOKENS'
	      AND t.name = 'int'
	)
	begin
	  ALTER TABLE G_SETUP ALTER COLUMN AI_AGENT_MAX_TOKENS NUMERIC(19,0) NULL;
	  PRINT 'Column AI_AGENT_MAX_TOKENS changed from INT to NUMERIC(19,0) in G_SETUP'
	end
	else
	begin
	  PRINT 'Column AI_AGENT_MAX_TOKENS already NUMERIC(19,0) in G_SETUP'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
