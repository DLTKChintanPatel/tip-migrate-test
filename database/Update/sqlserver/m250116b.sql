/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   Mods By: Enosis
   Date: 01/16/2025
   Versions: 10.19
   Issue: 2298071
   Desc: Insert Column COUNTRY in table STG_RECEIVER and update column length of COUNTRY column in RI_RECORD, RI_RECORD_AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm250116b'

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

		IF COL_LENGTH('STG_RECEIVER','COUNTRY') IS NULL
			ALTER TABLE STG_RECEIVER add COUNTRY NVARCHAR(8);
			
		IF COL_LENGTH('RI_RECORD','COUNTRY') IS NOT NULL
			ALTER TABLE RI_RECORD ALTER COLUMN COUNTRY NVARCHAR(8);
			
		IF COL_LENGTH('RI_RECORD_AUDIT','COUNTRY') IS NOT NULL
			ALTER TABLE RI_RECORD_AUDIT ALTER COLUMN COUNTRY NVARCHAR(8);

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		EXECUTE update_end_step @p_update_filename = @filename;
	END
GO
