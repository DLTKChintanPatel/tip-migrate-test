/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 11/11/2024
    versions: 10.19
    issue: 2197481
    desc: Trim firstName and lastName of loginId.
	*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm241111b';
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
	
    	BEGIN
			UPDATE AC_IDS 
			SET FIRSTNAME = TRIM(FIRSTNAME);
		END; 
		

		BEGIN
			UPDATE AC_IDS 
			SET LASTNAME = TRIM(LASTNAME); 
		END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
