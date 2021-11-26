/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-6072
       desc: Add new column NOTIFI_TEMPLT in CONDITIONAL_FORMAT table,
			 Insert default notification template for CONDITIONAL_FORMAT module in G_NOTIFICATION_TEMPLATE table
*/

DECLARE @filename varchar(10)
select @filename = 'm211126a'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.columnExists('CONDITIONAL_FORMAT', 'NOTIFI_TEMPLT');
	IF @ex < 1
	BEGIN
		ALTER TABLE CONDITIONAL_FORMAT ADD NOTIFI_TEMPLT NVARCHAR(100) DEFAULT 'Shop Floor Notification' WITH VALUES;
	END;
	
	IF NOT EXISTS (SELECT * FROM G_NOTIFICATION_TEMPLATE WHERE BUSINESS_UNIT = '???' AND MODULE_TYPE = 'CONDITIONAL_FORMAT' AND DESCRIPTION = 'Shop Floor Notification')
	BEGIN
		INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, REVISED_BY, DATE_REVISED, CONTENT) 
		VALUES('Shop Floor Notification', '???', 'CONDITIONAL_FORMAT', 'Shop Floor Notification', 
			'SMTP_USERNAME', 'system',  getdate(), 
			'<p>The Condition has been met for the following Work Order</p><p>Work Order: &lt;Work Order&gt;</p><p>Operation Code: &lt;Operation Code&gt;</p><p>Step Order: &lt;Step Order&gt;</p><p>Inventory Item Number: &lt;Inventory Item Number&gt;</p><p>Shelf Life Expiration Date: &lt;Shelf Life Expiration Date&gt;</p><p>Room Temperature Expiration Date: &lt;Room Temperature Expiration Date&gt;</p>');
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go