/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Added table index for G_AGENT_LOG_HEADER and G_AUDIT tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex1 int
select @filename = 'm211124j'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
    SET @ex1 = dbo.tableExists('G_AGENT_LOG_HEADER');
    IF @ex1 = 1
    BEGIN
        SET @ex = dbo.indexExists('G_AGENT_LOG_HEADER', 'G_AGENT_LOG_HEADER001');
        IF @ex < 1
        BEGIN
        CREATE INDEX G_AGENT_LOG_HEADER001 ON G_AGENT_LOG_HEADER (SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT);
        END
    END;

    SET @ex = dbo.indexExists('G_AUDIT', 'G_AUDIT002');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_AUDIT002 ON G_AUDIT (LOGINID, SERVER_NAME, BUSINESS_UNIT);
    END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go