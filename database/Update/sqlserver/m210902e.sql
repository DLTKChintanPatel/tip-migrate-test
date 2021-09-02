/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-5470
       desc: Add CH Status to CH quick find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210902e'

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
	
	  update q_type_quickfield set q_order = 6 where q_type = 'CH' and q_field_id = 1251;
	  update q_type_quickfield set q_order = 5 where q_type = 'CH' and q_field_id = 479;
	  update q_type_quickfield set q_order = 4 where q_type = 'CH' and q_field_id = 475;
	  update q_type_quickfield set q_order = 3 where q_type = 'CH' and q_field_id = 444;
	  
	  select @cnt = count(1) from q_type_quickfield where q_type = 'CH' and q_field_id = 440;
	  if @cnt < 1
	  BEGIN
		insert into q_type_quickfield (q_type, q_field_id, q_order) values ('CH', 440, 2);
	  End;
	  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
