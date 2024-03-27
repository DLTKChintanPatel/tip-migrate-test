/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/27/2024
   versions: 10.18.1
   issue: 2075282
   desc: script to add default value ATTACHMENT_GRP_SIGNATURE column of AC_IDS and AC_IDS_AUDIT tables and update existing null values
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240327xx'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
IF @res = 0
BEGIN
	PRINT 'execute ' + @filename

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	SET @cnt = dbo.columnExists('AC_IDS', 'ATTACHMENT_GRP_SIGNATURE');
    IF @cnt > 0
	BEGIN
		ALTER TABLE AC_IDS ADD DEFAULT 0 FOR ATTACHMENT_GRP_SIGNATURE;
        UPDATE AC_IDS SET ATTACHMENT_GRP_SIGNATURE = 0 WHERE ATTACHMENT_GRP_SIGNATURE IS NULL;
    END;

    SET @cnt = dbo.columnExists('AC_IDS_AUDIT', 'ATTACHMENT_GRP_SIGNATURE');
    IF @cnt > 0
	BEGIN
		ALTER TABLE AC_IDS_AUDIT ADD DEFAULT 0 FOR ATTACHMENT_GRP_SIGNATURE;
        UPDATE AC_IDS_AUDIT SET ATTACHMENT_GRP_SIGNATURE = 0 WHERE ATTACHMENT_GRP_SIGNATURE IS NULL;
    END;	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------

  EXECUTE update_end_step @p_update_filename = @filename;
END;

GO