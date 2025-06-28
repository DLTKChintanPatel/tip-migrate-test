/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: TQ-1519
       desc: Database script for default notification template for SN module
 New Fields: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191126e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default SN Notification Template' AND MODULE_TYPE = 'SN')
	 INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT 'Default SN Notification Template', BUSINESS_UNIT, 'SN', 'TIPQA Alert', 'SMTP_USERNAME', '<p>The Following Configuration has been changed:</p><p>&lt;Upper Level&gt;</p><p><br></p><p>Lower level Part Numbers Added:</p><p>&lt;Added Data&gt;</p><p><br></p><p>Lower level Part Numbers Removed:</p><p>&lt;Removed Data&gt;</p><p><br></p><p>On: &lt;Sysdate&gt;</p><p>By: &lt;Current User&gt;</p>.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';
	
	execute update_end_step @p_update_filename = @filename;
end
go
