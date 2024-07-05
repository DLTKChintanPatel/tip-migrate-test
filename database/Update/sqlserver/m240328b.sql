/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/28/2024
   versions: 10.18.1
   issue: TFS-2083015
   desc:  Updating Personnel_ID to be uppercase
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm240328b'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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
   
    SET @ex = dbo.columnExists('TM_PERSONNEL', 'PERSONNEL_ID');
    IF @ex > 0
        BEGIN            
            UPDATE TM_PERSONNEL SET PERSONNEL_ID = UPPER(PERSONNEL_ID);
        END;

    SET @ex = dbo.columnExists('TM_PERSONNEL_AUDIT', 'PERSONNEL_ID');
    IF @ex > 0
        BEGIN            
            UPDATE TM_PERSONNEL_AUDIT SET PERSONNEL_ID = UPPER(PERSONNEL_ID);
        END;
		
	SET @ex = dbo.columnExists('AC_IDS', 'PERSONNEL_ID');
    IF @ex > 0
        BEGIN            
            UPDATE AC_IDS SET PERSONNEL_ID = UPPER(PERSONNEL_ID);
        END;
		
	SET @ex = dbo.columnExists('AC_IDS_AUDIT', 'PERSONNEL_ID');
    IF @ex > 0
        BEGIN            
            UPDATE AC_IDS_AUDIT SET PERSONNEL_ID = UPPER(PERSONNEL_ID);
        END;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END
GO