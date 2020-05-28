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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190805e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default DM Notification Template' AND MODULE_TYPE = 'DM')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default DM Notification Template', BUSINESS_UNIT, 'DM', 'TIPQA Alert', 'SMTP_USERNAME', 'Document Management Default Notification DM Document &lt;DM_DOCUMENT.DMSN&gt; at Status &lt;DM Status&gt; in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; was assigned to &lt;DM_DOCUMENT.WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) on &lt;DM_DOCUMENT.DATE_MODIFIED&gt;.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default DM Escalation Template' AND MODULE_TYPE = 'DM')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default DM Escalation Template', BUSINESS_UNIT, 'DM', 'TIPQA Alert', 'SMTP_USERNAME', 'Document &lt;DM_DOCUMENT.DMSN&gt; Title &lt;DM Title&gt; Owner &lt;DM_DOCUMENT.OWNER&gt; (&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL&gt;) in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; is assigned to &lt;DM_DOCUMENT.DM_WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go