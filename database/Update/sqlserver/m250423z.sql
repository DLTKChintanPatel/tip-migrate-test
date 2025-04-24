/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/23/2025
   versions: 10.19
      issue: 2360081,2360731
       desc: Insert NC POPUP data
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm250423z'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
    BEGIN
        PRINT 'skipped ' + @filename 
        RETURN
    END
ELSE
BEGIN
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            SQL STATEMENTS HERE
    -- ----------------------------------------------------------------------
    
    
    
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO