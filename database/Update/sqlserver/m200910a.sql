/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/10/2020
   versions: 10.0.0.15
      issue: TWJ-1059
       desc: Add DATE_LAST_SURVEYED search fields in QueryBuilder/QuickFind for SM
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200910a'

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
	
	DELETE FROM Q_JOIN WHERE JOIN_TABLE = 'G_VENDOR_SURVEY' AND Q_TYPE = 'SM';
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'SM' AND Q_FIELD_ID = 906;
	if @cnt < 1
	BEGIN
		UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 1 WHERE Q_TYPE = 'SM' AND Q_ORDER > 6;
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SM' AND Q_FIELD_ID = 906;
	if @cnt < 1
	BEGIN
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_TYPE = 'SM' AND Q_ORDER > 8;
	End;
	
	select @cnt = count(1) from q_field where id = 906;
	if @cnt < 1
	BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (906, 'DATE_LAST_SURVEYED', 'SUPPLIER_INFO_GROUP', 'date', 'G_VENDOR_SURVEY.SURVEY_LAST', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 906 and q_type = 'SM';
	if @cnt < 1
	BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SM', 906, 9, NULL, NULL, NULL, NULL);
	End;
	
	select @cnt = count(1) from q_type_quickfield where q_field_id = 906 and q_type = 'SM';
	if @cnt < 1
	BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SM', 906, 7, NULL, NULL, NULL);
	End;
			 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
