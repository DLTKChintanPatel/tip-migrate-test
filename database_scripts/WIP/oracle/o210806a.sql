/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/06/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: Adding Default FME templates in G_NOTIFICATION_TEMPLATE table.
*/

set serveroutput on;

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210806a';
  res := update_begin_step(filename, '10.0.0.16');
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

        INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default Warn User Template', BUSINESS_UNIT, 'FME', 'TIPQA Alert - FME Escalation - Warn User', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;FME Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default Warn User Template' and MODULE_TYPE = 'FME');

		INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default Task Plan Template', BUSINESS_UNIT, 'FME', 'TIPQA Alert - FME Task Assignment', 'SMTP_USERNAME', '<p>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default Task Plan Template' and MODULE_TYPE = 'FME');

		INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default Escalation Template', BUSINESS_UNIT, 'FME', 'TIPQA Alert - FME Escalation', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default Escalation Template' and MODULE_TYPE = 'FME');

        INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default Reassignment Template', BUSINESS_UNIT, 'FME', 'TIPQA Alert - FME Assignment', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;FME Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default Reassignment Template' and MODULE_TYPE = 'FME');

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