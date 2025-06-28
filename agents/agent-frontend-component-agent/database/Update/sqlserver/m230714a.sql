/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   date: 07/14/2023
   versions: 10.0.0.17
   issue: TWJ-11003
   desc: Update Description of FME Notification Template.
*/

DECLARE @filename varchar(10)
DECLARE @res int;
DECLARE @ex int;
select @filename = 'm230714a'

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
	SET @ex = dbo.columnExists('G_NOTIFICATION_TEMPLATE', 'DESCRIPTION');	
	IF @ex = 1
	BEGIN
		UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = 'Default FME Reassignment Template' WHERE DESCRIPTION = 'Default Reassignment Template' AND MODULE_TYPE = 'FME'
		AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default FME Reassignment Template' and MODULE_TYPE = 'FME');
	END;

	BEGIN
		UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = 'Default FME Warn User Template' WHERE DESCRIPTION = 'Default Warn User Template' AND MODULE_TYPE = 'FME'
		AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default FME Warn User Template' and MODULE_TYPE = 'FME');
	END;

	BEGIN
		UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = 'Default FME Task Plan Template' WHERE DESCRIPTION = 'Default Task Plan Template' AND MODULE_TYPE = 'FME'
		AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default FME Task Plan Template' and MODULE_TYPE = 'FME');
	END;

	BEGIN
		UPDATE G_NOTIFICATION_TEMPLATE SET DESCRIPTION = 'Default FME Escalation Template' WHERE DESCRIPTION = 'Default Escalation Template' AND MODULE_TYPE = 'FME'
		AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = 'Default FME Escalation Template' and MODULE_TYPE = 'FME');
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
