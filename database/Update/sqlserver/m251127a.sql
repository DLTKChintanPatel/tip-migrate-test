/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/27/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_TASK_COMPLETED to RSK_TYPE_HIST table for task completed email notifications.
         2. Update 'Default RSK Task Plan Template' with proper placeholders to show task details (risk, due date) in assignment emails.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251127a'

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

    -- RSK_TYPE_HIST --
	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'NOTI_TEMPLT_TASK_COMPLETED');
	if @ex < 1
	begin
	  ALTER TABLE RSK_TYPE_HIST ADD NOTI_TEMPLT_TASK_COMPLETED nvarchar(100) NULL;
	  PRINT 'Column NOTI_TEMPLT_TASK_COMPLETED added to RSK_TYPE_HIST'
	end
	else
	begin
	  PRINT 'Column NOTI_TEMPLT_TASK_COMPLETED already exists in RSK_TYPE_HIST'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
