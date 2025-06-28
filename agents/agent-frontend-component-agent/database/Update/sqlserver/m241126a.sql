/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
	mods by: Enosis
	date: 11/26/2024
	versions: 10.19
	issue: 2252973
	desc: Modify CLASS_CODE, CLIFS_CODE, END_CATEGORY column length in NC_CUST_INTERFACE_POPUP2 to be 10.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm241126a'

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


		SET @ex = dbo.columnExists('NC_CUST_INTERFACE_POPUP2', 'CLASS_CODE');
		IF @ex = 1
		BEGIN
			ALTER TABLE NC_CUST_INTERFACE_POPUP2 ALTER COLUMN CLASS_CODE nvarchar(10);
		END;

		SET @ex = dbo.columnExists('NC_CUST_INTERFACE_POPUP2', 'CLIFS_CODE');
		IF @ex = 1
		BEGIN
			ALTER TABLE NC_CUST_INTERFACE_POPUP2 ALTER COLUMN CLIFS_CODE nvarchar(10);
		END;

		SET @ex = dbo.columnExists('NC_CUST_INTERFACE_POPUP2', 'END_CATEGORY');
		IF @ex = 1
		BEGIN
			ALTER TABLE NC_CUST_INTERFACE_POPUP2 ALTER COLUMN END_CATEGORY nvarchar(10);
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		EXECUTE update_end_step @p_update_filename = @filename;
	END
GO