/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/30/2021
   versions: 10.0.0.16
      issue: TWJ-6072
       desc: Update CONDITIONAL_FORMAT set default NOTIFI_TEMPLT for 'SN', 'TCM_INVENTORY_MASTER', 'TCM_VIEW_TRANSACTION', 'TCM_VIEW_ALLOCATION' module
*/

DECLARE @filename varchar(10)
select @filename = 'm211130b'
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
	IF @ex > 0
	BEGIN
		UPDATE CONDITIONAL_FORMAT SET NOTIFI_TEMPLT = 'Shop Floor Notification' WHERE NOTIFI_TEMPLT IS NULL AND MODULE_TYPE IN ('SN', 'TCM_INVENTORY_MASTER', 'TCM_VIEW_TRANSACTION', 'TCM_VIEW_ALLOCATION');
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go