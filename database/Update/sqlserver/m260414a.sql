/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Sadhana Tripathi
       date: 04/14/2026
   versions: 10.21
      issue: Bug 2540846 - G_INTERFACE_PROFILE field that stores the SCHEMA_PASSWORD is not encrypted.
       desc: Widen G_INTERFACE_PROFILE.SCHEMA_PASSWORD from VARCHAR(128) to VARCHAR(300)
             to accommodate AES-256 encrypted values stored at rest.
*/

DECLARE @filename varchar(10);
DECLARE @res int;

SELECT @filename = 'm260414a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.21';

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

    ALTER TABLE G_INTERFACE_PROFILE ALTER COLUMN SCHEMA_PASSWORD VARCHAR(300);
    PRINT 'G_INTERFACE_PROFILE.SCHEMA_PASSWORD widened to VARCHAR(300)';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
