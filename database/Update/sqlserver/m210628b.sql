/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-5392
       desc: Add a document path columns to the DM_TYPE, DM_TYPE_HIST, DM_DOCUMENT, and DM_DOCUMENT_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210628b'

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
	set @ex = dbo.columnExists('DM_TYPE', 'DEFAULT_DOC_PATH');
        if @ex < 1
	begin
	        ALTER TABLE DM_TYPE ADD DEFAULT_DOC_PATH NVARCHAR(255);

    end;

	set @ex = dbo.columnExists('DM_TYPE_HIST', 'DEFAULT_DOC_PATH');
        if @ex < 1
	begin
	        ALTER TABLE DM_TYPE_HIST ADD DEFAULT_DOC_PATH NVARCHAR(255);

    end;

	set @ex = dbo.columnExists('DM_DOCUMENT', 'CHECKEDOUT_DOC_PATH');
        if @ex < 1
	begin
	        ALTER TABLE DM_DOCUMENT ADD CHECKEDOUT_DOC_PATH NVARCHAR(255);

    end;

	set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'CHECKEDOUT_DOC_PATH');
        if @ex < 1
	begin
	        ALTER TABLE DM_DOCUMENT_HIST ADD CHECKEDOUT_DOC_PATH NVARCHAR(255);

    end;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
