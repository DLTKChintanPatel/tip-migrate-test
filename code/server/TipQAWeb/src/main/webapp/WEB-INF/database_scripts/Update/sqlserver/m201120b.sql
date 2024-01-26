/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/20/2020
   versions: 10.0.0.15
      issue: TWJ-2018
       desc: Add Inventory Item Number in Query Builder for traceable configuration upper level
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201120b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

    select @cnt = count(1) from q_field where id = 962;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (962, 'UPPER_LEVEL_INVENTORY_ITEM_NUMBER', 'UPPER_LEVEL_GROUP', 'text', 'SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER', 'T');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'SN_TC' and q_field_id = 962;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('SN_TC', 962, 53);
    End;

    select @cnt = count(1) from q_type_quickfield where q_type = 'SN_TC' and q_field_id = 962;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('SN_TC', 962, 7);
    End;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go