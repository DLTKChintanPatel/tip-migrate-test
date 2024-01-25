/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: pkk
       date: 04/02/2020
   versions: 10.0.0.11
      issue: 40431
       desc: Add UL work order and lot code to SN_TC quick find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200402b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	
	  update q_field set display_key = 'UL_WORK_ORDER' where id = 699;
	  update q_field set display_key = 'UL_LOT_CODE' where id = 700;
	  
	  update q_type_quickfield set q_order = 5 where q_type = 'SN_TC' and q_field_id = 725;
	  update q_type_quickfield set q_order = 6 where q_type = 'SN_TC' and q_field_id = 726;
	  
	  select @cnt = count(1) from q_type_quickfield where q_type = 'SN_TC' and q_field_id = 699;
	  if @cnt < 1
	  BEGIN
		insert into q_type_quickfield (q_type, q_field_id, q_order) values ( 'SN_TC', 699, 3);
	  End;
	  
	  select @cnt = count(1) from q_type_quickfield where q_type = 'SN_TC' and q_field_id = 700;
	  if @cnt < 1
	  BEGIN
		insert into q_type_quickfield (q_type, q_field_id, q_order) values ( 'SN_TC', 700, 4);
	  End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
