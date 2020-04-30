/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 04/27/2020
   versions: 10.0.0.12
      issue: 40532
       desc: add product sub group to query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200427c'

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
	select @cnt = count(1) from Q_FIELD where ID = 894;
	if @cnt < 1
	BEGIN
	  insert into q_field (id, display_key, grouping_key, q_op_group_name, db_field, force_upper) 
		values (894, 'PRODUCT_SUB_GROUP', 'NC_INFO_GROUP', 'text', 'NONCONFORM.PRODUCT_SUBGROUP', 'T');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_FIELD_ID = 894 and Q_TYPE = 'NC';
	if @cnt < 1
	BEGIN
	  insert into q_type_fields  (q_type, q_field_id, q_order) 
		values ('NC', 894, 37);
	End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
