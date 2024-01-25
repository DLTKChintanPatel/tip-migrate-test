/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/16/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Insert row for TASK_HEADER column in Q_FIELD and Q_TYPE_FIELD to add Task Header in APQ Query Builder 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210416a'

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
	
	
    select @cnt = count(1) from Q_FIELD where ID = 1045;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1045, 'TASK_HEADER', 'APQ_TASK_GROUP', 'tfOnly', 'APQ_TASK_PLAN.IS_HEADER', 'F');
    END;
    
    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = 1045;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('APQ', 1045, 59, 'APQ_TASK_GROUP', 'tfOnly');
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go