/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/18/2024
   versions: 10.18.1
      issue: 2068604
       desc: Deleting Rows from G_SERIAL_ASSIGN and G_SERIAL_ASSIGN_AUDIT that have SERIALNUM set to NULL.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240418a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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
	
	-- G_SERIAL_ASSIGN
	DELETE FROM G_SERIAL_ASSIGN WHERE SERIALNUM IS NULL OR SERIALNUM = '';
	
	
	-- G_SERIAL_ASSIGN_AUDIT
	DELETE FROM G_SERIAL_ASSIGN_AUDIT WHERE SERIALNUM IS NULL OR SERIALNUM = '';			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go