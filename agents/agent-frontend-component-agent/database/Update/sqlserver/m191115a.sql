/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/15/2019
   versions: 10.0.0.07
      issue: 38336
       desc: Add two fields to query builder for RI 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191115a'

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
	delete from q_type_fields where q_type = 'RI' and q_field_id in (342, 161);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191115a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  12, 342, 'RI_INFO_GROUP', 'text');
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 112, 161, 'RI_INFO_GROUP', 'date'); 
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
