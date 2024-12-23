/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
	mods by: Enosis
	date: 12/03/2024
	versions: 10.19
	issue: 2279505
	desc: Update the field 'Date Next PM Due' to map to PM_DUE_DATE in the GT Master and GT Process, and remove the PM Due Date field from the GT Process.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm241203a'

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

        BEGIN
			UPDATE Q_FIELD SET DB_FIELD='GT_PREVENT_MAINTENANCE.PM_DUE_DATE' WHERE ID=883;
		END

        BEGIN
			UPDATE Q_FIELD SET DB_FIELD='GT_PREVENT_MAINTENANCE.PM_DUE_DATE' WHERE ID=1259;
		END
		
        BEGIN
            Delete From Q_FIELD Where ID = 1000;
            Delete From Q_TYPE_QUICKFIELD Where Q_FIELD_ID = 1000;
            Delete From Q_TYPE_FIELDS Where Q_FIELD_ID = 1000;
        END

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		EXECUTE update_end_step @p_update_filename = @filename;
	END
GO