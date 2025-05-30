/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/30/2025
   versions: 10.19.2
      issue: AGENT_REFACTOR
       desc: Add GROUPING_ID to G_AGENT_LOG table.
*/

DECLARE @filename VARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;

SELECT @filename = 'm250530x';

EXECUTE @res = update_begin_step 
    @p_update_filename = @filename, 
    @p_version = '10.19.2';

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

    SET @ex = dbo.columnExists('G_AGENT_LOG', 'GROUPING_ID');
    IF @ex = 0
    BEGIN
        ALTER TABLE G_AGENT_LOG ALTER COLUMN GROUPING_ID NUMERIC(19, 0) NULL;
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
