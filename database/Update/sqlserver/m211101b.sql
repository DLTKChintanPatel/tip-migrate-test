/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/01/2021
   versions: 10.0.0.16
      issue: TWJ-6184
       desc: Add choice VOID for RSKStatus in query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211101b'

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

  select @cnt = count(1) from Q_CHOICE where OP_ID = '416' AND Q_VALUE = 'VD';
  if @cnt < 1
  BEGIN
      insert into q_choice (op_id, q_order, q_value, display_key) values ('416', 6, 'VD', 'VD');
  End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go