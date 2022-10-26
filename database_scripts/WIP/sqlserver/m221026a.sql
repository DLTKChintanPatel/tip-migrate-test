/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/25/2022
   versions: 10.0.0.17
   issue: TWJ-8643
   desc:  Create new table G_AGENT_LOG
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221026a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
    SET @ex = dbo.tableExists('G_AGENT_LOG');
    IF @ex < 1
    BEGIN
       CREATE TABLE G_AGENT_LOG (
        LOG_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
        LOG_DATE DATETIME NOT NULL,
        LOG_LEVEL NUMERIC(1) NOT NULL,
        LOG_TRACE NVARCHAR(255) NOT NULL,
        LOG_ID_FOR_EACH_RUN NUMERIC(10,0) NOT NULL,
        SERVICE_TYPE NVARCHAR(20) NOT NULL,
        PROCESS_TYPE NVARCHAR(20) NOT NULL,
        AGENT_TYPE NVARCHAR(20) NOT NULL,
        BUSINESS_UNIT NVARCHAR(3) NOT NULL,
        CONSTRAINT G_AGENT_LOG_PK PRIMARY KEY (LOG_ID)
       );
    END;

    SET @ex = dbo.indexExists('G_AGENT_LOG', 'G_AGENT_LOG001');
    IF @ex < 1
    BEGIN
       CREATE INDEX G_AGENT_LOG001 ON G_AGENT_LOG (SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT);
    END;

    SET @ex = dbo.indexExists('G_AGENT_LOG', 'G_AGENT_LOG002');
    IF @ex < 1
    BEGIN
       CREATE INDEX G_AGENT_LOG002 ON G_AGENT_LOG (LOG_ID_FOR_EACH_RUN, LOG_DATE);
    END;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go