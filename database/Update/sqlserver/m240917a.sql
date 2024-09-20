/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
        date: 09/17/2024
    versions: 10.19
    issue(s): PBI 2163769, DEV TASK 2163791, SUB TASK 2221403
        desc: Add DEFAULT_POPUP_CHECKBOX to CA_PROCESS_REPORT
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm240917a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';

IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SET @ex = dbo.columnExists('CA_PROCESS_REPORT', 'DEFAULT_POPUP_CHECKBOX');
	
	IF @ex < 1
	BEGIN
		ALTER TABLE CA_PROCESS_REPORT ADD DEFAULT_POPUP_CHECKBOX NVARCHAR(1) DEFAULT('F') NOT NULL;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
