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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190805d'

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
		
	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default CH Notification Template' AND MODULE_TYPE = 'CH')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CH Notification Template', BUSINESS_UNIT, 'CH', 'TIPQA Alert', 'SMTP_USERNAME', 'Complaint Handling Default Notification CH Document &lt;Ch Number&gt; at Status &lt;Ch Status&gt; in Business Unit &lt;CH IDENTIFICATION BUSINESS UNIT&gt; was assigned to &lt;CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CH_IDENTIFICATION.DATE_MODIFIED&gt;.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default CH Escalation Template' AND MODULE_TYPE = 'CH')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default CH Escalation Template', BUSINESS_UNIT, 'CH', 'TIPQA Alert', 'SMTP_USERNAME', 'CH Document &lt;CH_IDENTIFICATION.CANUMBER&gt; Customer &lt;CUSTOMER_NUMBER&gt; in Business Unit &lt;CH_IDENTIFICATION.BUSINESS_UNIT&gt; is assigned to &lt;CH_IDENTIFICATION.CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escalated.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go