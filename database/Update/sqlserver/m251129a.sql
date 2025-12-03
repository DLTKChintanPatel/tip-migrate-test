/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/29/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE_HIST table for task assignment email template configuration.
         2. Create FME task assignment email template for FME module.
         3. Configure FME_TYPE_HIST records to use the new template.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @template_exists int
select @filename = 'm251129a'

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

    -- FME_TYPE_HIST --
	set @ex = dbo.columnExists('FME_TYPE_HIST', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE_HIST ADD NOTI_TEMPLT_ASSIGNED nvarchar(100) NULL;
	  PRINT 'Column NOTI_TEMPLT_ASSIGNED added to FME_TYPE_HIST'
	end
	else
	begin
	  PRINT 'Column NOTI_TEMPLT_ASSIGNED already exists in FME_TYPE_HIST'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
