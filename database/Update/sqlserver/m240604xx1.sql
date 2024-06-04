/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/04/2024
   versions: 10.19
   issue: TFS-1920646
   desc:  Updating PART_REVISION of RI_CRITERIA to be uppercase
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm240604x1'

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
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------	
   
    SET @ex = dbo.columnExists('RI_CRITERIA', 'PART_REVISION');
    IF @ex > 0
        BEGIN            
            UPDATE RI_CRITERIA SET PART_REVISION = UPPER(PART_REVISION);
        END;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END
GO