/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190820a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	if exists (select * from sysindexes where name = 'STG_WORK_CENTER001')
    DROP INDEX STG_WORK_CENTER001 on STG_WORK_CENTER;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go