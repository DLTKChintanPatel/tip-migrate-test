/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/19/2024
   versions: 10.18.2
   issue: 1980313
   desc:  Placeholder script file to trigger DB Updater to migrate SR Attachments to SR_CRIT_ATTACH and SR_GRP_TO_ATTACH
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240619b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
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
	
	-- Placeholder script file to trigger DB Updater to migrate SR Attachments to SR_CRIT_ATTACH and SR_GRP_TO_ATTACH
	
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go