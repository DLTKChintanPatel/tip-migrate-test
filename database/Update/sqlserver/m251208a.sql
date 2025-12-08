/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 12/08/2025
   versions: 10.20
      issue: 2429381
       desc: Update STEP_ORDER column to NOT NULL with default value 0 in STG_WORK_ORDER_OPERATION_STEPS
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @tex int;
DECLARE @cex int;
SELECT @filename = 'm251208a';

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
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    -- Check if table exists
    SET @tex = dbo.tableExists('STG_WORK_ORDER_OPERATION_STEPS');
	SET @cex = dbo.columnExists('STG_WORK_ORDER_OPERATION_STEPS', 'STEP_ORDER');

	IF @tex > 0 AND @cex >= 1
	BEGIN
		-- Update any NULL values to 0 before making column NOT NULL
		UPDATE STG_WORK_ORDER_OPERATION_STEPS
		SET STEP_ORDER = 0
		WHERE STEP_ORDER IS NULL;

		-- Alter column to NOT NULL
		IF COL_LENGTH('STG_WORK_ORDER_OPERATION_STEPS','STEP_ORDER') IS NOT NULL
			ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ALTER COLUMN STEP_ORDER NUMERIC(10,0) NOT NULL;

		-- Add default constraint if it doesn't exist
		IF EXISTS(SELECT * FROM information_schema.columns
				  WHERE table_name = 'STG_WORK_ORDER_OPERATION_STEPS'
				  AND column_name = 'STEP_ORDER'
				  AND column_default IS NULL)
			ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ADD DEFAULT(0) FOR STEP_ORDER;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
