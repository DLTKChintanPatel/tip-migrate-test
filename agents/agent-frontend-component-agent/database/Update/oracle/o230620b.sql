/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   date: 06/20/2023
   versions: 10.0.0.17
   issue: TWJ-9978
   desc: Insert  APQ Default Notification Template for Existing Business Units in G_NOTIFICATION_TEMPLATE.
*/

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o230620b';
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
		    'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Notification Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Notification Template'' and MODULE_TYPE = ''APQ'')';      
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