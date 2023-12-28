/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/28/2023
   versions: 10.18
      issue: 2060894
       desc: Adding new columns in TCM_TRANSACTIONS and IM_MATERIAL_ALLOCATION tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231228a-2060894'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
if @res = 1
Begin
	PRINT 'skipped ' + @filename 
	RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	IF NOT EXISTS (
		SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
		WHERE TABLE_NAME = 'TCM_TRANSACTION' AND COLUMN_NAME IN ('HANDLING_LIFE_MINUTES', 'HANDLING_LIFE_EXPIRATION_DATE')
	)
	BEGIN
		ALTER TABLE TCM_TRANSACTION ADD
			HANDLING_LIFE_MINUTES NUMERIC(10,0),
			HANDLING_LIFE_EXPIRATION_DATE datetime;
	END;

	IF NOT EXISTS (
		SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
		WHERE TABLE_NAME = 'IM_MATERIAL_ALLOCATION' AND COLUMN_NAME IN ('REMAINING_HANDLING_LIFE_MINUTES', 'HANDLING_LIFE_MINUTES', 'HANDLING_LIFE_EXPIRATION_DATE')
	)
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD
			REMAINING_HANDLING_LIFE_MINUTES NUMERIC(10,0),
			HANDLING_LIFE_MINUTES NUMERIC(10,0),
			HANDLING_LIFE_EXPIRATION_DATE datetime;
	END;

	IF NOT EXISTS (SELECT 1 from INFORMATION_SCHEMA.COLUMNS where table_name = 'IM_MATERIAL_ALLOCATION' and column_name = 'REMAINING_HANDLING_LIFE_MINUTES' and column_default is not null)
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD DEFAULT (0) FOR REMAINING_HANDLING_LIFE_MINUTES;
	END;

-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	--execute update_end_step @p_update_filename = @filename;
End
--GO