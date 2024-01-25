/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/30/2020
   versions: 10.0.0.15
      issue: TWJ-1803
       desc: Adding Default APQ Reassignment Notification Template in G_NOTIFICATION_TEMPLATE table.
*/

set serveroutput on;

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200930b';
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

        INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default Reassignment Template', BUSINESS_UNIT, 'APQ', 'TIPQA Alert - APQ Assignment', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;APQ Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default Reassignment Template' and MODULE_TYPE = 'APQ');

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