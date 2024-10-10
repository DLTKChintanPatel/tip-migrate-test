/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Engineering - Nikita P
       date: 10/09/2024
   versions: 10.19
      issue: 2170752
       desc: Delete REQ_DM_NUMBER column from CM_TYPE and CM_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm241009a'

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
	
	IF COL_LENGTH('CM_TYPE','REQ_DM_NUMBER') IS NOT NULL
    ALTER TABLE CM_TYPE DROP COLUMN REQ_DM_NUMBER;
	
	IF COL_LENGTH('CM_TYPE_HIST','REQ_DM_NUMBER') IS NOT NULL
    ALTER TABLE CM_TYPE_HIST DROP COLUMN REQ_DM_NUMBER;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO