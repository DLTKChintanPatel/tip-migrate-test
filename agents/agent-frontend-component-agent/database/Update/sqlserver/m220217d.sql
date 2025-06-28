/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
		mods by: Enosis
		   date: 02/17/2022
	   versions: 10.0.0.17
		  issue: TWJ-6079
		   desc: Add new field to G_BUSINESS_UNIT_EXT add default SFE Action Item Notification template in G_NOTIFICATION_TEMPLATE
	 new field: SFE_ACTION_ITEM_EMAIL_TEMPLT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220217d'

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
	
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) 
	SELECT 'SFE Action Item Notification', BUSINESS_UNIT, 'SFE', 'TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>', 'SMTP_USERNAME', '<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Action Item &lt;Action Item Number&gt; has been assigned to you for Action.
	&lt;Action Item Summary&gt;</p>' 
	FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' 
	AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'SFE Action Item Notification' and MODULE_TYPE = 'SFE');
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFE_ACTION_ITEM_EMAIL_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFE_ACTION_ITEM_EMAIL_TEMPLT NVARCHAR(100) DEFAULT 'SFE Action Item Notification' WITH VALUES;
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
