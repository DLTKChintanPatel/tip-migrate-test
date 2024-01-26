/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/5/2019
    versions: 10.0.0.07
      issue: 
       desc: Populate the AM Notification Template for existing business units
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191105c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default AM Notification Template' AND MODULE_TYPE = 'AM')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default AM Notification Template', BUSINESS_UNIT, 'AM', 'TIPQA Alert', 'SMTP_USERNAME', 'Audit &lt;Sequence Number&gt; was assigned to &lt;Assigned To&gt; for completion on &lt;Audit Due Date&gt;. Status of audit is &lt;Audit Status&gt;.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';
	
	execute update_end_step @p_update_filename = @filename;
end
go
