/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Shivam Dangi
       date: 11/27/2025
   versions: 10.19.7
      issue: Bug-2520057
       desc: Fix Item Master Interface - Allow PROPRIETARY and DESIGN_AUTHORITY field updates
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm251127a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.7';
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

	-- Bug 2520057: Allow PROPRIETARY field updates from interface
	UPDATE G_AGENT_OVERWRITE_SETTINGS
	SET OVERWRITE_SETTING = 0,
		WHO_MODIFIED = 'BUG_2520057',
		DATE_MODIFIED = GETDATE()
	WHERE OVERWRITE_FIELD = 'PROPRIETARY';

	-- Bug 2520057: Allow DESIGN_AUTHORITY field updates from interface
	UPDATE G_AGENT_OVERWRITE_SETTINGS
	SET OVERWRITE_SETTING = 0,
		WHO_MODIFIED = 'BUG_2520057',
		DATE_MODIFIED = GETDATE()
	WHERE OVERWRITE_FIELD = 'DESIGN_AUTHORITY';

	PRINT 'Updated PROPRIETARY and DESIGN_AUTHORITY overwrite settings to ALLOW (0)';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
