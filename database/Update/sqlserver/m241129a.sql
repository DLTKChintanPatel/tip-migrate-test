/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 11/29/2024
    versions: 10.19
    issue: 2273495
    desc: rename IS_SERIALIZED column of STG_RECEIVER table to IS_SERIAL_CONTROLLED
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm241129a'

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
		SET @cnt = dbo.columnExists('STG_RECEIVER', 'IS_SERIALIZED');
		IF @cnt > 0
			BEGIN
				SET @cnt = dbo.columnExists('STG_RECEIVER', 'IS_SERIAL_CONTROLLED');
				IF @cnt > 0
					BEGIN
						ALTER TABLE STG_RECEIVER DROP COLUMN IS_SERIALIZED;
					END;
				ELSE
					BEGIN
						EXEC sp_rename 'STG_RECEIVER.IS_SERIALIZED', 'IS_SERIAL_CONTROLLED', 'COLUMN';
					END;
			END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
	END
GO