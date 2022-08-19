/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/19/2022
   versions: 10.0.0.17
      issue: TWJ-8347
       desc: Remove SERVICE_TYPE and LAST_ACTIVE_TIME columns from G_AGENT_SERVERS_V view
			 Delete G_AGENT_SERVICE_TO_SERVER table
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm220819a';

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
	
	IF OBJECT_ID('G_AGENT_SERVERS_V', 'V') IS NOT NULL
		EXECUTE('ALTER VIEW G_AGENT_SERVERS_V AS 
			SELECT
				AGENT_SERVERS_PK,
				AGENT_SERVER
			FROM
				G_AGENT_SERVERS')

	ELSE
		EXECUTE('CREATE VIEW G_AGENT_SERVERS_V AS 
			SELECT
				AGENT_SERVERS_PK,
				AGENT_SERVER
			FROM
				G_AGENT_SERVERS')

			
	SET @ex = dbo.tableExists('G_AGENT_SERVICE_TO_SERVER');
	IF @ex >= 1
	BEGIN
		DROP TABLE G_AGENT_SERVICE_TO_SERVER;
	END 
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
