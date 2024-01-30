/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/12/2020
   versions: 10.0.0.15
      issue: TWJ-2060
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for traceable configuratio lower level
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201112a'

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

    select @cnt = count(1) from q_field where id = 960;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (960, 'INVENTORY_ITEM_NUMBER', 'LOWER_LEVEL_GROUP', 'text', 'SN_LOWER_LEVEL_EXT.INVENTORY_ITEM_NUMBER', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'SN_TC' and q_field_id = 960;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('SN_TC', 960, 52);
    End;
	
	
	select @cnt = count(1) from q_join where join_table = 'SN_LOWER_LEVEL_EXT' and q_type = 'SN_TC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('SN_LOWER_LEVEL_EXT', 'SN_TC', 'JOIN SN_LOWER_LEVEL snlower1 ON snlower1.LL_ULSN = SN_UPPER_LEVEL.ULSN AND snlower1.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT AND snlower1.UL_REV = SN_UPPER_LEVEL.UL_REV', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'JOIN SN_LOWER_LEVEL snlower1 ON snlower1.LL_ULSN = SN_UPPER_LEVEL.ULSN AND snlower1.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT AND snlower1.UL_REV = SN_UPPER_LEVEL.UL_REV' 
		WHERE join_table = 'SN_LOWER_LEVEL_EXT' and q_type = 'SN_TC' and join_level = 1;
	END;
	
	select @cnt = count(1) from q_join where join_table = 'SN_LOWER_LEVEL_EXT' and q_type = 'SN_TC' and join_level = 2;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('SN_LOWER_LEVEL_EXT', 'SN_TC', 'JOIN SN_LOWER_LEVEL_EXT ON snlower1.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL_EXT.SN_LOWER_LEVEL_PK', 2);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'JOIN SN_LOWER_LEVEL_EXT ON snlower1.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL_EXT.SN_LOWER_LEVEL_PK' 
		WHERE join_table = 'SN_LOWER_LEVEL_EXT' and q_type = 'SN_TC' and join_level = 2;
	END;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
