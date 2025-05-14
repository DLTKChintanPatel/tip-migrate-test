/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/14/2025
   versions: 10.19.1
      issue: TFS-2339841
       desc: Make PART_REVISION column nullable in the RI_MASTER, RI_SKIP_LOT_HIST, and RI_FIRST_RCPT_HIST table.
*/

DECLARE @filename VARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;

SELECT @filename = 'm250514a';

EXECUTE @res = update_begin_step 
    @p_update_filename = @filename, 
    @p_version = '10.19.1';

IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;

    -- ----------------------------------------------------------------------
    -- Put all SQL statements here
    -- ----------------------------------------------------------------------

    SET @ex = dbo.columnExists('RI_MASTER', 'PART_REVISION');
    IF @ex > 0
    BEGIN
        ALTER TABLE RI_MASTER ALTER COLUMN PART_REVISION NVARCHAR(20) NULL;
    END;

    SET @ex = dbo.columnExists('RI_SKIP_LOT_HIST', 'PART_REVISION');
    IF @ex > 0
    BEGIN
        ALTER TABLE RI_SKIP_LOT_HIST ALTER COLUMN PART_REVISION NVARCHAR(20) NULL;
    END;

    SET @ex = dbo.columnExists('RI_FIRST_RCPT_HIST', 'PART_REVISION');
    IF @ex > 0
    BEGIN
        ALTER TABLE RI_FIRST_RCPT_HIST ALTER COLUMN PART_REVISION NVARCHAR(20) NULL;
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
