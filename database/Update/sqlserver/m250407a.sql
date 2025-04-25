/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 04/07/2025
   versions: 10.19
   issue: 2293066
   desc: Increase the size of MANUFACTURER_SN table of the GT_MASTER, GT_MASTER_HIST, STG_GAGE_MASTER tables.
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @ex INT
SELECT @filename = 'm250407a'
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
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

	SET @ex = dbo.columnExists('GT_MASTER', 'MANUFACTURER_SN');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_MASTER ALTER COLUMN MANUFACTURER_SN NVARCHAR(40);
	END;

	SET @ex = dbo.columnExists('GT_MASTER_HIST', 'MANUFACTURER_SN');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_MASTER_HIST ALTER COLUMN MANUFACTURER_SN NVARCHAR(40);
	END;

    SET @ex = dbo.columnExists('STG_GAGE_MASTER', 'MANUFACTURER_SN');
	IF @ex > 0
	BEGIN
		ALTER TABLE STG_GAGE_MASTER ALTER COLUMN MANUFACTURER_SN NVARCHAR(40);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
END
go
