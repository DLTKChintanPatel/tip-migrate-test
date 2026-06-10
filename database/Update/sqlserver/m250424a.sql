/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 04/24/2025
   versions: 10.19
   issue: 2314783
   desc: Increase the size of CERTIFICATE_NUM table of the GT_MASTER, GT_MASTER_HIST, STG_GAGE_MASTER, GT_PREVENT_MAINTENANCE, 
         GT_PREVENT_MAINTENANCE_HIST, GT_CAL_RECORD, STG_GT_CAL_RECORD tables.
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @ex INT
SELECT @filename = 'o250424a'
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

	SET @ex = dbo.columnExists('GT_MASTER', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_MASTER ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

	SET @ex = dbo.columnExists('GT_MASTER_HIST', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_MASTER_HIST ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

    SET @ex = dbo.columnExists('STG_GAGE_MASTER', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE STG_GAGE_MASTER ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

    SET @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_PREVENT_MAINTENANCE ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

    SET @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE_HIST', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_PREVENT_MAINTENANCE_HIST ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

    SET @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE STG_GT_CAL_RECORD ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

    SET @ex = dbo.columnExists('GT_CAL_RECORD', 'CERTIFICATE_NUM');
	IF @ex > 0
	BEGIN
		ALTER TABLE GT_CAL_RECORD ALTER COLUMN CERTIFICATE_NUM NVARCHAR(60);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
END
go
