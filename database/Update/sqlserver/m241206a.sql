/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: ENOSIS
   date: 12/06/2024
   versions: 10.19
   issue: 2277114
   desc: Change data type of VALUE field of CH_PRODUCT_STD and CH_PRODUCT_STD_AUDIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm241206a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
    BEGIN
        PRINT 'skipped ' + @filename 
        RETURN
    END
ELSE
    BEGIN
        PRINT 'execute ' + @filename
        -- ----------------------------------------------------------------------
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------
        set @ex = dbo.columnExists('CH_PRODUCT_STD', 'VALUE');
        IF @ex = 1
        BEGIN
            ALTER TABLE CH_PRODUCT_STD ALTER COLUMN VALUE NUMERIC(12, 2);
        END;
        
        set @ex = dbo.columnExists('CH_PRODUCT_STD_AUDIT', 'VALUE');
        IF @ex = 1
        BEGIN
            ALTER TABLE CH_PRODUCT_STD_AUDIT ALTER COLUMN VALUE NUMERIC(12, 2);
        END;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_END_step @p_update_filename = @filename;
    END
GO
