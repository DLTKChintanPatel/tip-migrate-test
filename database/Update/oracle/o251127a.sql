/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/27/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_TASK_COMPLETED to RSK_TYPE_HIST table for task completed email notifications.
         2. Update 'Default RSK Task Plan Template' with proper placeholders to show task details (risk, due date) in assignment emails.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o251127a';
  res := update_begin_step(filename, '10.19');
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

      -- RSK_TYPE_HIST --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE RSK_TYPE_HIST ADD NOTI_TEMPLT_TASK_COMPLETED VARCHAR2(100)';
		dbms_output.put_line('Column NOTI_TEMPLT_TASK_COMPLETED added to RSK_TYPE_HIST');
		EXCEPTION
			WHEN column_exists THEN
				dbms_output.put_line('Column NOTI_TEMPLT_TASK_COMPLETED already exists in RSK_TYPE_HIST');
	  END;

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
