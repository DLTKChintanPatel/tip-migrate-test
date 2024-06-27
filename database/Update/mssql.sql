/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 06/29/2024
   versions: 10.19
      issue: 1914674
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240629-'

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
		
		-- add column in RI_RECORD
		SET @cnt = dbo.columnExists('RI_RECORD', 'RECEIPT_NUM');
		IF @cnt < 1
		BEGIN
			ALTER TABLE RI_RECORD ADD RECEIPT_NUM  NVARCHAR(20);
		END;
		-- add column in RI_RECORD_AUDIT
		SET @cnt = dbo.columnExists('RI_RECORD_AUDIT', 'RECEIPT_NUM');
		IF @cnt < 1
		BEGIN
			ALTER TABLE RI_RECORD_AUDIT ADD RECEIPT_NUM  NVARCHAR(20);
		END;
		-- update query builder
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	--	execute update_end_step @p_update_filename = @filename;
	END
--GO