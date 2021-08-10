/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 08/10/2021
   versions: 10.0.0.16
   issue: TWJ-2264
   desc: Update notification template content for DATE_ACTION_DUE and DATE_EXTENDED coming from CA_TASK_PLAN
*/
SET DEFINE OFF;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210810a';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    UPDATE
        G_NOTIFICATION_TEMPLATE
    SET
        CONTENT =
    (SELECT
        REPLACE(CONTENT, 'CORRECT.DATE_ACTION_DUE', 'CA_TASK_PLAN.DATE_ACTION_DUE'))
    WHERE
    MODULE_TYPE = 'CA' 
    AND 
    (CONTENT LIKE '%&lt;CORRECT.DATE_ACTION_DUE&gt;%');

    UPDATE
        G_NOTIFICATION_TEMPLATE
    SET
        CONTENT =
    (SELECT
        REPLACE(CONTENT, 'CORRECT.DATE_EXTENDED', 'CA_TASK_PLAN.DATE_EXTENDED'))
    WHERE
    MODULE_TYPE = 'CA' 
    AND 
    (CONTENT LIKE '%&lt;CORRECT.DATE_EXTENDED&gt;%');

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
Exit;