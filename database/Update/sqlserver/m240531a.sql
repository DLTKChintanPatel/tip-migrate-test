/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 05/31/2024
   versions: 10.19
   issue: 2059368
   desc: add SYSTEM_ADMINISTRATOR and AUTHENTIFICATION_METHOD to AC_IDS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240531a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 0
BEGIN
	PRINT 'execute ' + @filename

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	SET @cnt = dbo.columnExists('AC_IDS', 'SYSTEM_ADMINISTRATOR');
    IF @cnt > 0
	BEGIN
        ALTER TABLE AC_IDS ADD SYSTEM_ADMINISTRATOR nvarchar(1) DEFAULT 'F' WITH VALUES;
        UPDATE AC_IDS SET SYSTEM_ADMINISTRATOR = 'T' WHERE AC_IDS_PK = 1;
    END;

    SET @cnt = dbo.columnExists('AC_IDS', 'AUTHENTIFICATION_METHOD');
    IF @cnt > 0
	BEGIN
		ALTER TABLE AC_IDS ADD AUTHENTIFICATION_METHOD nvarchar(1);
    END;	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------

  EXECUTE update_end_step @p_update_filename = @filename;
END;

GO