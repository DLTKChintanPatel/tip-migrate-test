/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/07/2023
   versions: 10.18
      issue: 2016681
       desc: Add REMAINING_CONTAINER_QTY column in the TCM_TRANSACTION table.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;
DECLARE @ex int

SELECT @filename = 'm231107a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	SET @ex = dbo.columnExists('TCM_TRANSACTION', 'REMAINING_CONTAINER_QTY');
	IF @ex < 1
	BEGIN
		ALTER TABLE TCM_TRANSACTION ADD REMAINING_CONTAINER_QTY NUMERIC(14, 4);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
