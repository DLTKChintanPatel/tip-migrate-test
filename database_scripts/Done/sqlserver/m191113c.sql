/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 38364
       desc: change order of first two items for quick find
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191113c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	update q_type_quickfield
	set q_order = 1
	where q_type = 'DM'
	and q_field_id = 403;
	
	update q_type_quickfield
	set q_order = 2
	where q_type = 'DM'
	and q_field_id = 402;
	
	execute update_end_step @p_update_filename = @filename;
end
go
