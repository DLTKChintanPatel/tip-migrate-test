/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   date: 07/20/2023
   versions: 10.0.0.17
   issue: TWJ-9952
   desc: Insert RSK and FME Default Notification Template for Existing Business Units in G_NOTIFICATION_TEMPLATE.
*/

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o230720a';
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
		    'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default RSK Notification Template'', BUSINESS_UNIT, ''RSK'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Notification Template'' and MODULE_TYPE = ''RSK'')';      
		END;  
		
		BEGIN
        Execute Immediate
		    'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Notification Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Failure Mode and Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Notification Template'' and MODULE_TYPE = ''FME'')';      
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