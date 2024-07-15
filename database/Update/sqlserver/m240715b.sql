/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/15/2024
   versions: 10.18.3
      issue: 2134421
       desc: Alter the values of ALLOW_EDIT_DISP_TASK_INSTRUCTIONS column in NC_PWADMIN table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm240715b'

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
	
	-- Altering values
	set @ex = dbo.columnExists('NC_PWADMIN', 'ALLOW_EDIT_DISP_TASK_INSTRUCTIONS');
	if @ex > 0
	begin
	  UPDATE NC_PWADMIN
	  SET ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = CASE 
												  WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = 'T' THEN 'F'
												  WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS = 'F' THEN 'T'
												  WHEN ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IS NULL THEN 'T'
											   END
	  WHERE ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IN ('T', 'F') OR ALLOW_EDIT_DISP_TASK_INSTRUCTIONS IS NULL;
	end;
				

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go