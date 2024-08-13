/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/12/2024
   versions: 10.18.4
      issue: 2191532
       desc: update existing data in DB
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm240812b'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.4';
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
		
		BEGIN
			UPDATE IM_MATERIAL_ALLOCATION
			SET IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE=TCM_ALLOC_STAT.TRANSACTION_TYPE
			FROM IM_MATERIAL_ALLOCATION
			INNER JOIN TCM_ALLOC_STAT
				ON IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS=TCM_ALLOC_STAT.ALLOCATION_STATUS
				AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT=TCM_ALLOC_STAT.BUSINESS_UNIT;
		END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO