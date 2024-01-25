/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/15/2019
   versions: 10.0.0.07
      issue: 38366
       desc: Add field for query builder for DM
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191115c'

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
	delete from q_type_fields where q_type = 'DM' and q_field_id = 873;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191115c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (873, 'PRODUCT_SUBGROUP', 'DOC_GROUP', 'text', 'DM_DOCUMENT.PRODUCT_SUBGROUP');
    insert into q_type_fields (q_type, q_order, q_field_id) values('DM', 26, 873); 
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
