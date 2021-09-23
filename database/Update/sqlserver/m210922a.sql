/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/22/2021
   versions: 10.0.0.16
      issue: TWJ-6052
       desc: Insert CM Default Notification Templates for Existing Business Units in G_NOTIFICATION_TEMPLATE.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);

select @filename = 'm210922a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CM Warn User Template', BUSINESS_UNIT, 'CM', 'TIPQA Alert - CM Escalation - Warn User', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;CM Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default CM Warn User Template' and MODULE_TYPE = 'CM');

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CM Notification Template', BUSINESS_UNIT, 'CM', 'TIPQA Alert - CM Notification', 'SMTP_USERNAME', '<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default CM Notification Template' and MODULE_TYPE = 'CM');

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CM Task Plan Template', BUSINESS_UNIT, 'CM', 'TIPQA Alert - CM Task Assignment', 'SMTP_USERNAME', '<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default CM Task Plan Template' and MODULE_TYPE = 'CM');

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CM Escalation Template', BUSINESS_UNIT, 'CM', 'TIPQA Alert - CM Escalation', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default CM Escalation Template' and MODULE_TYPE = 'CM');

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CM Reassignment Template', BUSINESS_UNIT, 'CM', 'TIPQA Alert - CM Assignment', 'SMTP_USERNAME', '<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;CM Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default CM Reassignment Template' and MODULE_TYPE = 'CM');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go