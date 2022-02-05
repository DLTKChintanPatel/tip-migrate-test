/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
		mods by: Enosis
		   date: 02/01/2022
	   versions: 10.0.0.16
		  issue: TWJ-6079
		   desc: Add new fields to G_OPERATION_EXT and G_OPERATION_HIST and add default sfe witness and inspection notification templates in G_NOTIFICATION_TEMPLATE
	 new fields: WITNESS_EMAIL_TEMPLT, INSPECT_APPROVAL_GRP, INSPECT_EMAIL_TEMPLT, AlW_PROC_OPEN_ACTION_ITEM
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220201b';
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
		Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD WITNESS_EMAIL_TEMPLT VARCHAR2(100) DEFAULT ''Shop Floor Witness Notification'' ';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD WITNESS_EMAIL_TEMPLT VARCHAR2(100) DEFAULT ''Shop Floor Witness Notification''';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  Execute Immediate 'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Shop Floor Witness Notification'', BUSINESS_UNIT, ''OPERATION_CODE'', ''TIPQA Alert - Witness Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require a Witness to be performed for the Approval Group &lt;Approval Group&gt;</p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Shop Floor Witness Notification'' and MODULE_TYPE = ''OPERATION_CODE'')';
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD INSPECT_APPROVAL_GRP VARCHAR2(8)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD INSPECT_APPROVAL_GRP VARCHAR2(8)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD INSPECT_EMAIL_TEMPLT VARCHAR2(100) DEFAULT ''Shop Floor Inspection Notification'' ';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD INSPECT_EMAIL_TEMPLT VARCHAR2(100) DEFAULT ''Shop Floor Inspection Notification'' ';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  Execute Immediate 'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Shop Floor Inspection Notification'', BUSINESS_UNIT, ''OPERATION_CODE'', ''TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require an Inspection to be performed for the Approval Group &lt;Approval Group&gt;</p>''  FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Shop Floor Inspection Notification'' and MODULE_TYPE = ''OPERATION_CODE'')';
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD AlW_PROC_OPEN_ACTION_ITEM VARCHAR2(1) DEFAULT (''N'')';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD AlW_PROC_OPEN_ACTION_ITEM VARCHAR2(1) DEFAULT (''N'')';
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