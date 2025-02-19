/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 02/19/2025
    versions: 18.8.2
    issue: 2330311
    desc: rename IS_SERIALIZED column of STG_RECEIVER table to IS_SERIAL_CONTROLLED
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm251902a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '18.8.2';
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

    SET @ex = dbo.columnExists('STG_RECEIVER', 'IS_SERIAL_CONTROLLED');
	IF @ex < 1
	BEGIN
		EXEC sp_rename 'STG_RECEIVER.IS_SERIALIZED', 'IS_SERIAL_CONTROLLED', 'COLUMN';;
	END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
	END
GO