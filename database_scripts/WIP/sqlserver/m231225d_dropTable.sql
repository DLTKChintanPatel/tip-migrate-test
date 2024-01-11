/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 01/08/2024
   versions: 10.17.1
   issue: 
   desc:  Dropping Tables that has no hbm file
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm-mis-drp-tab-1'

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

  --   --RI_RECORD_EXT TODO:
  --   IF OBJECT_ID (N'RI_RECORD_EXT', N'U') IS NOT NULL DROP TABLE RI_RECORD_EXT;

  --   --G_AGENT_LOG_DETAIL
  --   SET @ex = dbo.tableExists('G_AGENT_LOG_DETAIL');
	-- IF @ex >= 1
	-- BEGIN
	-- 	DROP TABLE G_AGENT_LOG_DETAIL;
	-- END 

  --   --RI_TRANSACT_EXT
  --   if exists (select * from sysobjects where name = 'RI_TRANSACT_EXT')
  --   DROP TABLE RI_TRANSACT_EXT;
    

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go