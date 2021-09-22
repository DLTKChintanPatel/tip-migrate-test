/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/10/2021
   versions: 10.0.0.16
      issue: TWJ-5634
       desc: 1) Added new column 'NOTIFI_TEMPLT' in 'G_INTERFACE_PROFILE' table.
             2) Updated MESSAGE_TYPE column length of G_EMAIL_MSG_WEB.
             3) Inserting new notification template for each active Business Unit.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210910a'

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

	set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'NOTIFI_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_INTERFACE_PROFILE ADD NOTIFI_TEMPLT NVARCHAR(100) DEFAULT 'DEFAULT Agent Error Notification' WITH VALUES;
	end;

	ALTER TABLE G_EMAIL_MSG_WEB ALTER COLUMN MESSAGE_TYPE NVARCHAR(20);

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'DEFAULT Agent Error Notification', BUSINESS_UNIT, 'INTERFACE', 'Interface Profile: <INTERFACE_PROFILE> Agent <AGENT_NAME> Error Logged in Maintenance', 'admin@tiptech.com', '<p>The following agent has logged an error in the Maintenance tab of the agent reported below: Interface Profile: &lt;INTERFACE_PROFILE&gt; Agent Name: &lt;AGENT_NAME&gt;</p><p><br></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'DEFAULT Agent Error Notification' and MODULE_TYPE = 'INTERFACE');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go