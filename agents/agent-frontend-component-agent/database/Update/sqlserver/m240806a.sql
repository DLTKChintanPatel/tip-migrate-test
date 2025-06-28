/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.19
      issue: 2010853
       desc: add PART_TYPE column in G_ITEM_MASTER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240806a'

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
		
		-- add column in G_ITEM_MASTER
		SET @cnt = dbo.columnExists('G_ITEM_MASTER', 'PART_TYPE');
		IF @cnt < 1
		BEGIN
			ALTER TABLE G_ITEM_MASTER ADD PART_TYPE  NVARCHAR(20);
		END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO