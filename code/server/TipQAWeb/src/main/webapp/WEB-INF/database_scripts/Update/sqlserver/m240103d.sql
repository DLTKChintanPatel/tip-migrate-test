/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/03/2024
   versions: 10.18
      issue: 2006380
       desc: Drop DM_WHERE_USED table's R_STATUS and ACTIVE columns.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm240103d';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
    SET @ex = dbo.columnExists('DM_WHERE_USED', 'R_STATUS');
	IF @ex > 0
	BEGIN
		ALTER TABLE DM_WHERE_USED DROP COLUMN R_STATUS;
	END;
	
	SET @ex = dbo.columnExists('DM_WHERE_USED', 'ACTIVE');
	IF @ex > 0
	BEGIN
		ALTER TABLE DM_WHERE_USED DROP COLUMN ACTIVE;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
