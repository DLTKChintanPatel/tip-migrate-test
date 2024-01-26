/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 38383
       desc: Have all values for selection
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191113a'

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
	delete from q_choice where op_id = '253';
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191113a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 1, 'P', 'SUB_TIER_PRIMARY');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 2, 'S', 'SUB_TIER');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 3, 'B', 'SUB_TIER_BOTH');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
