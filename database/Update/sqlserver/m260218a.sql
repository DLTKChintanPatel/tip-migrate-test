/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Milind Ghawale
   date: 02/18/2026
   versions: 10.20
   issue: 2288695
   desc: Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE table for task assignment email template configuration.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm260218a'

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

    -- FME_TYPE --
	set @ex = dbo.columnExists('FME_TYPE', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE ADD NOTI_TEMPLT_ASSIGNED nvarchar(100) NULL;
	  PRINT 'Column NOTI_TEMPLT_ASSIGNED added to FME_TYPE'
	end
	else
	begin
	  PRINT 'Column NOTI_TEMPLT_ASSIGNED already exists in FME_TYPE'
	end;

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

    -- Set default template for existing records where email is enabled
    -- Using dynamic SQL to avoid compilation error when column is newly added
    DECLARE @sql NVARCHAR(MAX);
    DECLARE @rowcount INT;

    -- Update FME_TYPE
    SET @sql = N'
        UPDATE FME_TYPE
        SET NOTI_TEMPLT_ASSIGNED = ''Default FME Task Plan Template''
        WHERE SEND_TASK_EMAIL_ASSIGNED = ''T''
          AND (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''')';
    EXEC sp_executesql @sql;
    SET @rowcount = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowcount AS VARCHAR) + ' FME_TYPE records with default template';

    -- Update FME_TYPE_HIST (all revisions)
    SET @sql = N'
        UPDATE FME_TYPE_HIST
        SET NOTI_TEMPLT_ASSIGNED = ''Default FME Task Plan Template''
        WHERE SEND_TASK_EMAIL_ASSIGNED = ''T''
          AND (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''')';
    EXEC sp_executesql @sql;
    SET @rowcount = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowcount AS VARCHAR) + ' FME_TYPE_HIST records with default template';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
