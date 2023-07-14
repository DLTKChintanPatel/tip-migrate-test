/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   date: 07/14/2023
   versions: 10.0.0.17
   issue: TWJ-11003
   desc: Update Description of FME Notification Template.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o230714a';
  res := update_begin_step(filename, '10.0.0.17');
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
		BEGIN
        Execute Immediate
        'UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = ''Default FME Reassignment Template'' WHERE DESCRIPTION = ''Default Reassignment Template'' AND MODULE_TYPE = ''FME'' AND
        BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Reassignment Template'' and MODULE_TYPE = ''FME'')';
		END;  

    BEGIN
        Execute Immediate
        'UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = ''Default FME Warn User Template'' WHERE DESCRIPTION = ''Default Warn User Template'' AND MODULE_TYPE = ''FME'' AND
        BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Warn User Template'' and MODULE_TYPE = ''FME'')';
		END;  

    BEGIN
        Execute Immediate
        'UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = ''Default FME Task Plan Template'' WHERE DESCRIPTION = ''Default Task Plan Template'' AND MODULE_TYPE = ''FME'' AND
        BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Task Plan Template'' and MODULE_TYPE = ''FME'')';
		END;  

    BEGIN
        Execute Immediate
        'UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = ''Default FME Escalation Template'' WHERE DESCRIPTION = ''Default Escalation Template'' AND MODULE_TYPE = ''FME'' AND
        BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Escalation Template'' and MODULE_TYPE = ''FME'')';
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