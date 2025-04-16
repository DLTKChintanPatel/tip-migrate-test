/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/17/2024
   versions: 10.18.4
      issue: 2205854
       desc: Add new nullable columns (IS_SERIALIZED and IS_TRACEABLE_CONTROLLED) to STG_RECEIVER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm240817a'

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
		
		-- Check if IS_SERIAL_CONTROLLED exists before adding IS_SERIALIZED
		SET @ex = dbo.columnExists('STG_RECEIVER', 'IS_SERIAL_CONTROLLED');
		IF @ex < 1
			BEGIN
				SET @ex = dbo.columnExists('STG_RECEIVER', 'IS_SERIALIZED');
				IF @ex < 1
					BEGIN
						ALTER TABLE STG_RECEIVER ADD IS_SERIALIZED NVARCHAR(1);
					END;
			END;
		
		SET @ex = dbo.columnExists('STG_RECEIVER', 'IS_TRACEABLE_CONTROLLED');
		IF @ex < 1
			BEGIN
				ALTER TABLE STG_RECEIVER ADD IS_TRACEABLE_CONTROLLED NVARCHAR(1);
			END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO