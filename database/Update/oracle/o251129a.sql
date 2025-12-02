/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/29/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE_HIST table for task assignment email template configuration.
         2. Create FME task assignment email template for FME module.
         3. Configure FME_TYPE_HIST records to use the new template.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  template_exists NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o251129a';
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
	  --		Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- FME_TYPE_HIST --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE FME_TYPE_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100)';
		dbms_output.put_line('Column NOTI_TEMPLT_ASSIGNED added to FME_TYPE_HIST');
		EXCEPTION
			WHEN column_exists THEN
				NULL;
	  END;

      -- Check if FME Task Assigned Template already exists --
      SELECT COUNT(*) INTO template_exists
      FROM G_NOTIFICATION_TEMPLATE
      WHERE DESCRIPTION = 'Default FME Task Plan Template'
      AND MODULE_TYPE = 'FME';

      -- Create FME Task Assignment Email Template if it doesn't exist --
      IF template_exists = 0 THEN
        INSERT INTO G_NOTIFICATION_TEMPLATE (
          DESCRIPTION,
          BUSINESS_UNIT,
          MODULE_TYPE,
          SUBJECT,
          CONTENT,
          FROM_EMAIL,
          REVISED_BY,
          DATE_REVISED
        ) VALUES (
          'Default FME Task Plan Template',
          'DEF',
          'FME',
          'FME Task Assignment - <FME Number>',
          '<p><b>Failure Mode Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;Assign To&gt; (&lt;Assign To Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Revised By&gt; (&lt;Revised By Details&gt;) on &lt;DATE_MODIFIED&gt;</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Action&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
          'SMTP_USERNAME',
          'SYSTEM',
          SYSDATE
        );

        dbms_output.put_line('Default FME Task Plan Template created successfully');
      ELSE
        dbms_output.put_line('Default FME Task Plan Template already exists, skipping creation');
      END IF;

	  -- Configure FME_TYPE_HIST to use the new template --
	  -- Use dynamic SQL to handle the newly added column
	  BEGIN
	    EXECUTE IMMEDIATE 'UPDATE FME_TYPE_HIST
	      SET NOTI_TEMPLT_ASSIGNED = ''Default FME Task Plan Template'',
	          DATE_MODIFIED = SYSDATE,
	          WHO_MODIFIED = ''SYSTEM''
	      WHERE (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''')
	      AND SEND_TASK_EMAIL_ASSIGNED = ''T''';

	    dbms_output.put_line('FME_TYPE_HIST records configured for task assignment emails');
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
