/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fixing FME Query Builder forms
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210823b'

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

	UPDATE Q_FIELD SET DISPLAY_KEY = 'MANUFACTURER_PART_NUMBER' where ID = 1114;

	select @cnt = count(1) from q_field where id = 1253;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1253, 'DATE_EXTENDED', 'FME_INFO_GROUP', 'date', 'FME_RECORD.FME_EXTENSION', 'F');
    END;

	select @cnt = count(1) from q_field where id = 1254;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1254, 'DATE_NEXT_ESCALATION_DUE', 'FME_INFO_GROUP', 'date', 'FME_RECORD.NEXT_ESC_DATE', 'F');
    END;

	select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1107 and q_order > 9;
	if @cnt < 1
	begin
	  update q_type_fields set q_order = q_order + 2 where q_type = 'FME' and q_order > 7;
	end;

    select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1252;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('FME', 1253, 8, 'FME_INFO_GROUP', 'date');
	END;

	select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1254;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('FME', 1254, 9, 'FME_INFO_GROUP', 'date');
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go