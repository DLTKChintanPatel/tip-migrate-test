/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/29/2021
   versions: 10.0.0.16
      issue: TWJ-5612
       desc: Update VALUE_ALLOWED for which is blank fields 
*/

DECLARE @filename varchar(10)
select @filename = 'm210929d'
DECLARE @res int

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
	
	UPDATE CONDITIONAL_OPERATION SET VALUE_ALLOWED = 'F' WHERE ID = 'ISBLANK' and OP_GROUP_NAME = 'ncStatus';
	UPDATE CONDITIONAL_OPERATION SET VALUE_ALLOWED = 'F' WHERE ID = 'ISBLANK1' and OP_GROUP_NAME = 'caStatus';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go