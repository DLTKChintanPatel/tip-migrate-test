/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/26/2022
   versions: 10.0.0.17
   issue: TWJ-8643
   desc: Delete G_AGENT_LOG_HEADER and G_AGENT_LOG_DETAIL table.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm221026c';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
			
	SET @ex = dbo.tableExists('G_AGENT_LOG_HEADER');
	IF @ex >= 1
	BEGIN
		DROP TABLE G_AGENT_LOG_HEADER;
	END 

    SET @ex = dbo.tableExists('G_AGENT_LOG_DETAIL');
	IF @ex >= 1
	BEGIN
		DROP TABLE G_AGENT_LOG_DETAIL;
	END 
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
