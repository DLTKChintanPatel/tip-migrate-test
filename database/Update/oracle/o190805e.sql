/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Populate G_NOTIFICATION_TEMPLATE data for DM
 New Fields: 
*/

set serveroutput on;
set escape on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190805e';
  res := update_begin_step(filename, '7.10.10');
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
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default DM Notification Template'', BUSINESS_UNIT, ''DM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Document Management Default Notification DM Document \&lt;DM_DOCUMENT.DMSN\&gt; at Status \&lt;DM Status\&gt; in Business Unit \&lt;DM_DOCUMENT.BUSINESS_UNIT\&gt; was assigned to \&lt;DM_DOCUMENT.WHO_RESP\&gt; (\&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) on \&lt;DM_DOCUMENT.DATE_MODIFIED\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
	  Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default DM Escalation Template'', BUSINESS_UNIT, ''DM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Document \&lt;DM_DOCUMENT.DMSN\&gt; Title \&lt;DM Title\&gt; Owner \&lt;DM_DOCUMENT.OWNER\&gt; (\&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL\&gt;) in Business Unit \&lt;DM_DOCUMENT.BUSINESS_UNIT\&gt; is assigned to \&lt;DM_DOCUMENT.DM_WHO_RESP\&gt; (\&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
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