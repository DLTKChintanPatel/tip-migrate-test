/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc:  Dropping Tables that has no hbm file
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240118c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
    --G_AGENT_LOG_HEADER
  SET @cnt = dbo.tableExists('G_AGENT_LOG_HEADER');
	IF @cnt >= 1
	BEGIN
		DROP TABLE G_AGENT_LOG_HEADER;
	END 

  SET @cnt = dbo.tableExists('SFE_RECORD_TOOLS');
	IF @cnt >= 1
	BEGIN
		DROP TABLE SFE_RECORD_TOOLS;
	END
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go