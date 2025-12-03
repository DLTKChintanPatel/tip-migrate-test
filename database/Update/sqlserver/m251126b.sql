/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/26/2025
   versions: 10.19
   issue: 2288695
   desc: Update 'Default CM Task Plan Template' to display task codes for bulk email notifications.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm251126b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

	-- No changes needed - template updates removed as per requirements

	-- ----------------------------------------------------------------------
	--			Log the mod - do not modify this procedure call
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End
