/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: mwi
       date: 06/07/2026
   versions: 10.20
      issue: 2690125
       desc: Place holder SQL so the SQL file name does not get used, the actual SQL change is Oracle only in SQL file o260607a
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm260607a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
