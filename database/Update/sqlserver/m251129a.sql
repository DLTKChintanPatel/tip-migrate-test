/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Milind Ghawale
   date: 11/29/2025
   versions: 10.20
   issue: 2288695
   desc: Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE_HIST table for task assignment email template configuration.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251129a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

    -- Bug 2690104: wrap UPDATE in sp_executesql so it is parsed after the ALTER above runs.
    EXEC sp_executesql N'
        UPDATE FME_TYPE_HIST
           SET NOTI_TEMPLT_ASSIGNED = ''Default FME Task Plan Template''
         WHERE SEND_TASK_EMAIL_ASSIGNED = ''T''
           AND (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''');
        PRINT ''Updated '' + CAST(@@ROWCOUNT AS VARCHAR) + '' FME_TYPE_HIST records with default template'';
    ';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
