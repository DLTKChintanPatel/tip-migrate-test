/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Populate G_NOTIFICATION_TEMPLATE data for NC
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190806b'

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
	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default NC Notification Template' AND MODULE_TYPE = 'NC')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default NC Notification Template', BUSINESS_UNIT, 'NC', 'TIPQA Alert', 'SMTP_USERNAME', 'NC document &lt;NC Number&gt; Quantity Nonconforming &lt;NC_QTY_NC&gt; at Status &lt;NC Status&gt; in Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt; was assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) by &lt;NONCONFORM.WHO_MODIFIED&gt; ( &lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL&gt; ) on &lt;NONCONFORM.DATE_MODIFIED&gt; &lt;WITH_COMMENTS&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default NC Escalation Template' AND MODULE_TYPE = 'NC')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default NC Escalation Template', BUSINESS_UNIT, 'NC', 'TIPQA Alert', 'SMTP_USERNAME', 'Nonconformance &lt;NC Number&gt; Part Number &lt;Part Number&gt; Quantity &lt;NC_QTY_NC&gt; is assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated. Last Action &lt;NONCONFORM.DATE_MODIFIED&gt; Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt;. NC Summary: &lt;NONCONFORM.NC_SUMMARY&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go