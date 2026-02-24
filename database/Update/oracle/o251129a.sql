/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Milind Ghawale
   date: 11/29/2025
   versions: 10.20
   issue: 2288695
   desc: Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE_HIST table for task assignment email template configuration.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  template_exists NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o251129a';
  res := update_begin_step(filename, '10.20');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --		Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- FME_TYPE_HIST --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE FME_TYPE_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100)';
		dbms_output.put_line('Column NOTI_TEMPLT_ASSIGNED added to FME_TYPE_HIST');
		EXCEPTION
			WHEN column_exists THEN
				dbms_output.put_line('Column NOTI_TEMPLT_ASSIGNED already exists in FME_TYPE_HIST');
	  END;

      -- Set default template for existing records where email is enabled
      BEGIN
        UPDATE FME_TYPE_HIST
        SET NOTI_TEMPLT_ASSIGNED = 'Default FME Task Plan Template'
        WHERE SEND_TASK_EMAIL_ASSIGNED = 'T'
          AND (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '');
        dbms_output.put_line('Updated ' || SQL%ROWCOUNT || ' FME_TYPE_HIST records with default template');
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
