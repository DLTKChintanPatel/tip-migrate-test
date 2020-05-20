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
  IF COL_LENGTH('STG_PROJECT','APPLIES_TO_FRACAS') IS NOT NULL
    ALTER TABLE STG_PROJECT DROP COLUMN APPLIES_TO_FRACAS;
	
  IF COL_LENGTH('G_AGENT_LOG_DETAIL','AGENT_LOG_DETAIL_ID') IS NULL
    ALTER TABLE G_AGENT_LOG_DETAIL ADD AGENT_LOG_DETAIL_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL;
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_AGENT_LOG_DETAIL')
    alter table G_AGENT_LOG_DETAIL add constraint G_AGENT_LOG_DETAIL_PK Primary Key(AGENT_LOG_DETAIL_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

