/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/25/2022
   versions: 10.0.0.17
      issue: TWJ-8030
       desc: Add TRANSACTION_SN to IM_MATERIAL_ALLOCATION table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220525b'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SET @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'TRANSACTION_SN');
	IF @ex < 1
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_SN NUMERIC(10, 0);
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
