/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
		mods by: Enosis
		   date: 02/01/2022
	   versions: 10.0.0.16
		  issue: TWJ-6079
		   desc: Add new fields to G_OPERATION_EXT and G_OPERATION_HIST and add default sfe witness and inspection notification templates in G_NOTIFICATION_TEMPLATE
	 new fields: WITNESS_EMAIL_TEMPLT, INSPECT_APPROVAL_GRP, INSPECT_EMAIL_TEMPLT, AlW_PROC_OPEN_ACTION_ITEM
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220201b'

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
	
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'WITNESS_EMAIL_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD WITNESS_EMAIL_TEMPLT NVARCHAR(100) DEFAULT 'Shop Floor Witness Notification' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_HIST', 'WITNESS_EMAIL_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD WITNESS_EMAIL_TEMPLT NVARCHAR(100) DEFAULT 'Shop Floor Witness Notification' WITH VALUES;
	end;
	
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Shop Floor Witness Notification', BUSINESS_UNIT, 'OPERATION_CODE', 'TIPQA Alert - Witness Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>', 'SMTP_USERNAME', '<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require a Witness to be performed for the Approval Group &lt;Approval Group&gt;</p>' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Shop Floor Witness Notification' and MODULE_TYPE = 'OPERATION_CODE');
	
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'INSPECT_APPROVAL_GRP');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD INSPECT_APPROVAL_GRP NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_HIST', 'INSPECT_APPROVAL_GRP');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD INSPECT_APPROVAL_GRP NVARCHAR(8);
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'INSPECT_EMAIL_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD INSPECT_EMAIL_TEMPLT NVARCHAR(100) DEFAULT 'Shop Floor Inspection Notification' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_HIST', 'INSPECT_EMAIL_TEMPLT');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD INSPECT_EMAIL_TEMPLT NVARCHAR(100) DEFAULT 'Shop Floor Inspection Notification' WITH VALUES;
	end;
	
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Shop Floor Inspection Notification', BUSINESS_UNIT, 'OPERATION_CODE', 'TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>', 'SMTP_USERNAME', '<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require an Inspection to be performed for the Approval Group &lt;Approval Group&gt;</p>'  FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Shop Floor Inspection Notification' and MODULE_TYPE = 'OPERATION_CODE');
	
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'AlW_PROC_OPEN_ACTION_ITEM');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD AlW_PROC_OPEN_ACTION_ITEM NVARCHAR(1) DEFAULT ('N') WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_HIST', 'AlW_PROC_OPEN_ACTION_ITEM');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD AlW_PROC_OPEN_ACTION_ITEM NVARCHAR(1) DEFAULT ('N') WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
