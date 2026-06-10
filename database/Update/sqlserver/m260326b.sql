/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Ramesh Kumar S
       date: 03/26/2026
   versions: 10.20
      issue: 2630314
       desc: JMW-0006 — Add INCLUDE_IN_DELA column to DM_TYPE table.
             New checkbox "Include Documents in Dela Search Results" on DM > DM Type > Integration tab.
             Default 'N' (not selected) — DM Type documents are excluded from DELA indexing unless
             an admin explicitly enables this flag per DM Type.
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm260326b';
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
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Add INCLUDE_IN_DELA column to DM_TYPE if it does not already exist
    IF NOT EXISTS (
        SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'DM_TYPE' AND COLUMN_NAME = 'INCLUDE_IN_DELA'
    )
    BEGIN
        ALTER TABLE DM_TYPE ADD INCLUDE_IN_DELA NVARCHAR(1) NOT NULL DEFAULT 'N';
        PRINT 'Added INCLUDE_IN_DELA NVARCHAR(1) DEFAULT N to DM_TYPE';
    END;
    ELSE
    BEGIN
        PRINT 'INCLUDE_IN_DELA already exists on DM_TYPE, skipping';
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
