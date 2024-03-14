/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/02/2021
   versions: 10.0.0.16
      issue: TWJ-2513
       desc: Adding Percent Complete and Risk Assessment Level in APQ Fast Find dropdown and renaming fields in Dashboard's APQ Dataset.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210602a'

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


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 1031;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1031, 16, 'number');
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 1039;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1039, 18, 'apqRiskLevel');
    END;

    UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_PERCENT_COMPLETE' WHERE ID = 1031;

    UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_ACTION_DUE' WHERE ID = 1033;

    UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_COMPLETED' WHERE ID = 1034;

    UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_EXTENDED' WHERE ID = 1035;

    UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_RISK_ASSESSMENT_LEVEL' WHERE ID = 1039;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go