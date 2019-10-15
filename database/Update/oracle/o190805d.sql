/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Populate G_NOTIFICATION_TEMPLATE data for CH
 New Fields: 
*/

set serveroutput on;
set escape on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190805d';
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
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CH Notification Template'', BUSINESS_UNIT, ''CH'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Complaint Handling Default Notification CH Document \&lt;Ch Number\&gt; at Status \&lt;Ch Status\&gt; in Business Unit \&lt;CH IDENTIFICATION BUSINESS UNIT\&gt; was assigned to \&lt;CH_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) on \&lt;CH_IDENTIFICATION.DATE_MODIFIED\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
	  Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CH Escalation Template'', BUSINESS_UNIT, ''CH'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''CH Document \&lt;CH_IDENTIFICATION.CANUMBER\&gt; Customer \&lt;CUSTOMER_NUMBER\&gt; in Business Unit \&lt;CH_IDENTIFICATION.BUSINESS_UNIT\&gt; is assigned to \&lt;CH_IDENTIFICATION.CH_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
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