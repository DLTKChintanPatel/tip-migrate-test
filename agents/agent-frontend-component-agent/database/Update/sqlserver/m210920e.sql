/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-5533
       desc: Add and Update fields for GT Process and GT Master Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210920e'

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
	
	select @cnt = count(1) from Q_FIELD where ID = 1258
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1258, 'DATE_CURRENT_CALIBRATION_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.CAL_DUE_DATE', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'GT_PR' and q_field_id = 1258
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('GT_PR', 1258, 41, 'GT_PROCESS_GROUP', 'date');
	END;

	select @cnt = count(1) from Q_FIELD where ID = 1259
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1259, 'DATE_NEXT_PM_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'GT_PR' and q_field_id = 1259
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('GT_PR', 1259, 42, 'GT_PROCESS_GROUP', 'date');
	END;
	
	select @cnt = count(1) from Q_FIELD where ID = 1260
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1260, 'DATE_LAST_MAINTAINED', 'GT_MASTER_GROUP', 'date', 'GT_PREVENT_MAINTENANCE.LAST_PM_DATE', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'GT_MS' and q_field_id = 1260
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('GT_MS', 1260, 81, 'GT_MASTER_GROUP', 'date');
	END;
	
	update Q_FIELD set DISPLAY_KEY = 'DATE_LAST_CALIBRATION' where ID = 571;
	
	update Q_FIELD set DISPLAY_KEY = 'DATE_NEXT_PM_DUE', DB_FIELD = 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE' where ID = 883;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go