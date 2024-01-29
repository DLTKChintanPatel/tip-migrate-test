/*
   Quality Database Modification SQL Server Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: pkk
       date: 04/07/2020
   versions: 10.0.0.12
      issue: 37511
       desc: Rename RI manufacturer cage code to cage code
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200407a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	  update q_field
	  set display_key = 'CAGE_CODE'
	  where id = 867;
	  
	  update q_type_fields
	  set q_order = 22
	  where q_field_id = 867 
	  and q_type = 'RI';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
