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
		EXCEPTION
			WHEN column_exists THEN
				NULL;
	  END;

	  -- Update RSK Task Assignment Email Template --
	  -- Update the existing 'Default RSK Task Plan Template' used by all RSK types
	  -- Note: Server automatically appends the task assignment notice, so we don't include it in template
	  UPDATE G_NOTIFICATION_TEMPLATE
	  SET CONTENT = '<p><b>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;Assign To&gt; (&lt;Assign To Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Revised By&gt; (&lt;Revised By Details&gt;) on &lt;DATE_MODIFIED&gt;</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Risk&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
		  SUBJECT = 'RSK Task Assignment - <RSK Number>',
		  DATE_REVISED = SYSDATE,
		  REVISED_BY = 'SYSTEM'
	  WHERE DESCRIPTION = 'Default RSK Task Plan Template'
	  AND MODULE_TYPE = 'RSK';

	  dbms_output.put_line('Default RSK Task Plan Template updated successfully');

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
