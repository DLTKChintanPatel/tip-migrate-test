/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1804
       desc: Insert query for APQ Default Notification Templates for Existing Business Units in G_NOTIFICATION_TEMPLATE.
*/

set serveroutput on;

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200923r';
  res := update_begin_step(filename, '10.0.0.15');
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
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Warn User Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Escalation - Warn User'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;APQ Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Warn User Template'' and MODULE_TYPE = ''APQ'')';

		Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Task Plan Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Task Assignment'', ''SMTP_USERNAME'', ''<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Task Plan Template'' and MODULE_TYPE = ''APQ'')';

		Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Escalation Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Escalation'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Escalation Template'' and MODULE_TYPE = ''APQ'')';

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