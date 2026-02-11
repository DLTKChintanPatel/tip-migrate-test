/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Asik Gazi
   date: 01/13/2026
   versions: 10.20
   issue: 2570689
   desc: Add NOTIFI_TEMPLT_ASSIGNED column to APQ_TYPE and APQ_TYPE_HIST tables.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm260113a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END;

ELSE
BEGIN
    PRINT 'execute ' + @filename;
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- APQ_TYPE --
    SET @ex = dbo.columnExists('APQ_TYPE', 'NOTIFI_TEMPLT_ASSIGNED');
    IF @ex < 1
    BEGIN
        ALTER TABLE APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
        PRINT 'Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE';
    END
    ELSE
    BEGIN
        PRINT 'Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE';
    END;

    -- APQ_TYPE_HIST --
    SET @ex = dbo.columnExists('APQ_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
    IF @ex < 1
    BEGIN
        ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED nvarchar(100) NULL;
        PRINT 'Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE_HIST';
    END
    ELSE
    BEGIN
        PRINT 'Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE_HIST';
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
