/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/26/2025
   versions: 10.19
   issue: 2288695
   desc: Add column NOTIFI_TEMPLT_ASSIGNED to CM_TYPE_HIST table for task assignment email notifications.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251126a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    -- CM_TYPE_HIST --
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
	  ALTER TABLE CM_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
	  PRINT 'Column NOTIFI_TEMPLT_ASSIGNED added to CM_TYPE_HIST'
	end
	else
	begin
	  PRINT 'Column NOTIFI_TEMPLT_ASSIGNED already exists in CM_TYPE_HIST'
	end;

	-- Populate with default template for task assignments (check again after ALTER)
	set @ex = dbo.columnExists('CM_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
	if @ex >= 1
	begin
	  EXEC('UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_ASSIGNED = ''Default CM Task Plan Template''');
	  PRINT 'Default template set for CM_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED'
	end;

	-- ----------------------------------------------------------------------
	--			Log the mod - do not modify this procedure call
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End
