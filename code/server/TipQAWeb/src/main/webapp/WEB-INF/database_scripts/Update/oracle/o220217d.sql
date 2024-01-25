/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
		mods by: Enosis
		   date: 02/17/2022
	   versions: 10.0.0.17
		  issue: TWJ-6079
		   desc: Add new field to G_BUSINESS_UNIT_EXT add default SFE Action Item Notification template in G_NOTIFICATION_TEMPLATE
	 new field: SFE_ACTION_ITEM_EMAIL_TEMPLT
*/

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220217d';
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
	  
	Execute Immediate 'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) 
	SELECT ''SFE Action Item Notification'', BUSINESS_UNIT, ''SFE'', ''TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Action Item &lt;Action Item Number&gt; has been assigned to you for Action.
	&lt;Action Item Summary&gt;</p>'' 
	FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND 
	BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''SFE Action Item Notification'' and MODULE_TYPE = ''SFE'')';

	  BEGIN
		Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFE_ACTION_ITEM_EMAIL_TEMPLT VARCHAR2(100) DEFAULT ''SFE Action Item Notification'' ';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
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