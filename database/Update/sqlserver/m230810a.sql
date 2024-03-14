/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/10/2023
   versions: 10.0.0.17
      issue: 1980071
       desc: Inserting default notification template for each active Business Unit.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230810a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	

    INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'DEFAULT Agent Error Notification', BUSINESS_UNIT, 'INTERFACE', 'Interface Profile: <INTERFACE_PROFILE> Agent <AGENT_NAME> Error Logged in Maintenance', 'admin@tiptech.com', '<p>The following agent has logged an error in the Maintenance tab of the agent reported below: Interface Profile: &lt;INTERFACE_PROFILE&gt; Agent Name: &lt;AGENT_NAME&gt;</p><p><br></p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'DEFAULT Agent Error Notification' and MODULE_TYPE = 'INTERFACE');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go