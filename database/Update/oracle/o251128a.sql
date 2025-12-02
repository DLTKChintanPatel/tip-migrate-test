/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/28/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_ASSIGNED to NC_TYPE_HIST table for task assignment email template configuration.
         2. Create NC task assignment email template for NC module.
         3. Configure NC_TYPE_HIST records to use the new template.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  template_exists NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o251128a';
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

      -- NC_TYPE_HIST --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100)';
		dbms_output.put_line('Column NOTI_TEMPLT_ASSIGNED added to NC_TYPE_HIST');
		EXCEPTION
			WHEN column_exists THEN
				NULL;
	  END;

      -- Check if NC Task Assigned Template already exists --
      SELECT COUNT(*) INTO template_exists
      FROM G_NOTIFICATION_TEMPLATE
      WHERE DESCRIPTION = 'NC Task Assigned Template'
      AND MODULE_TYPE = 'NC';

      -- Create NC Task Assignment Email Template if it doesn't exist --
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
          'NC Task Assigned Template',
          'DEF',
          'NC',
          'NC Task Assignment - <NC Number>',
          '<p><b>Nonconformance &lt;NC Number&gt; at Status &lt;NC Status&gt; in Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt; - Task(s) assigned by &lt;NONCONFORM.WHO_MODIFIED&gt; (&lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL&gt;) on &lt;NONCONFORM.DATE_MODIFIED&gt;</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Code&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
          'SMTP_USERNAME',
          'SYSTEM',
          SYSDATE
        );

        dbms_output.put_line('NC Task Assigned Template created successfully');
      ELSE
        dbms_output.put_line('NC Task Assigned Template already exists, skipping creation');
      END IF;

	  -- Configure NC_TYPE_HIST to use the new template --
	  -- Use dynamic SQL to handle the newly added column
	  BEGIN
	    EXECUTE IMMEDIATE 'UPDATE NC_TYPE_HIST
	      SET NOTI_TEMPLT_ASSIGNED = ''NC Task Assigned Template'',
	          REV_DATE = SYSDATE,
	          WHO_MODIFIED = ''SYSTEM''
	      WHERE (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''')
	      AND SEND_TASK_EMAIL_ASSIGNED = ''T''';

	    dbms_output.put_line('NC_TYPE_HIST records configured for task assignment emails');
	  END;

	  -- Configure NC_TYPE_EXT_HIST to use the new template --
	  -- This table's values override NC_TYPE_HIST, so it must also be updated
	  BEGIN
	    EXECUTE IMMEDIATE 'UPDATE NC_TYPE_EXT_HIST
	      SET NOTI_TEMPLT_ASSIGNED = ''NC Task Assigned Template''
	      WHERE BUSINESS_UNIT = ''ORA''
	        AND (NOTI_TEMPLT_ASSIGNED IS NULL
	             OR NOTI_TEMPLT_ASSIGNED = ''''
	             OR NOTI_TEMPLT_ASSIGNED = ''Default NC Escalation Template'')';

	    dbms_output.put_line('NC_TYPE_EXT_HIST records configured for task assignment emails');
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
