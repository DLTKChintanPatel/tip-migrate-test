/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/5/2019
    versions: 10.0.0.07
      issue: 
       desc: Populate the AM Notification Template for existing business units
*/

set serveroutput on;
set escape on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191105c';
  res := update_begin_step(filename, '10.0.0.07');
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
	  Execute Immediate 
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default AM Notification Template'', BUSINESS_UNIT, ''AM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Audit \&lt;Sequence Number\&gt; was assigned to \&lt;Assigned To\&gt; for completion on \&lt;Audit Due Date\&gt;. Status of audit is \&lt;Audit Status\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'''; 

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