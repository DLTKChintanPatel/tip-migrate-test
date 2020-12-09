/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/16/2019
   versions: 7.10.10
      issue: 
       desc: 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190716a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('STG_PROJECT', 'APPLIES_TO_FRACAS');
	if @ex > 0
	begin
		ALTER TABLE STG_PROJECT DROP COLUMN APPLIES_TO_FRACAS;
	end;
	
	
	set @ex = dbo.columnExists('G_AGENT_LOG_DETAIL', 'AGENT_LOG_DETAIL_ID');
	if @ex < 1
	begin
		ALTER TABLE G_AGENT_LOG_DETAIL ADD AGENT_LOG_DETAIL_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL;	
	end;
	
	alter table G_AGENT_LOG_DETAIL add constraint G_AGENT_LOG_DETAIL_PK Primary Key(AGENT_LOG_DETAIL_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

