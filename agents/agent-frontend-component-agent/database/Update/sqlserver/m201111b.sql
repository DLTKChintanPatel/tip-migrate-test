/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-2060
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for traceable configuratio lower level
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201111b'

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

    select @cnt = count(1) from q_field where id = 959;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (959, 'ACTIVE_RECORDS_ONLY', 'LOWER_LEVEL_GROUP', 'tfOnly', 'SN_LOWER_LEVEL2.FIELD_THAT_DOES_NOT_EXIST', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'SN_TC' and q_field_id = 959;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('SN_TC', 959, 51);
    End;
	
	select @cnt = count(1) from q_join where join_table = 'SN_LOWER_LEVEL2' and q_type = 'SN_TC' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('SN_LOWER_LEVEL2', 'SN_TC', 'LEFT JOIN SN_LOWER_LEVEL snll2 ON (SN_UPPER_LEVEL.ULSN=snll2.LL_ULSN) AND (SN_UPPER_LEVEL.UL_REV=snll2.UL_REV) AND (SN_UPPER_LEVEL.BUSINESS_UNIT=snll2.BUSINESS_UNIT)', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN SN_LOWER_LEVEL snll2 ON (SN_UPPER_LEVEL.ULSN=snll2.LL_ULSN) AND (SN_UPPER_LEVEL.UL_REV=snll2.UL_REV) AND (SN_UPPER_LEVEL.BUSINESS_UNIT=snll2.BUSINESS_UNIT)' 
		WHERE join_table = 'SN_LOWER_LEVEL2' and q_type = 'SN_TC' and join_level = 1;
	END;
	
	
	select @cnt = count(1) from q_join where join_table = 'SN_LOWER_LEVEL2' and q_type = 'SN_TC' and join_level = 2;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('SN_LOWER_LEVEL2', 'SN_TC', 'JOIN SN_LOWER_LEVEL snll3 ON snll3.LL_ULSN = SN_UPPER_LEVEL.ULSN AND snll3.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT', 2);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'JOIN SN_LOWER_LEVEL snll3 ON snll3.LL_ULSN = SN_UPPER_LEVEL.ULSN AND snll3.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT' 
		WHERE join_table = 'SN_LOWER_LEVEL2' and q_type = 'SN_TC' and join_level = 2;
	END;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
