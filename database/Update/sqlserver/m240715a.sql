/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/15/2024
   versions: 10.18.3
      issue: 2134421
       desc: Rename the column ALLOW_EDIT_KEY_TASK_DATA to ALLOW_EDIT_DISP_TASK_INSTRUCTIONS in NC_PWADMIN table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm240715a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.3';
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
	
	-- Label
	set @ex = dbo.columnExists('NC_PWADMIN', 'ALLOW_EDIT_KEY_TASK_DATA');
	if @ex > 0
	begin
	  EXEC sp_rename 'NC_PWADMIN.ALLOW_EDIT_KEY_TASK_DATA', 'ALLOW_EDIT_DISP_TASK_INSTRUCTIONS', 'COLUMN';
	end;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go