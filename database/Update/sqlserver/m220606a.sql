/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 06/06/2022
   versions: 10.0.0.17
      issue: TWJ-8037
       desc: Update any legacy GT Screen Layout Preferences that differ from available layouts in WEB
*/

DECLARE @filename varchar(10)
select @filename = 'm220606a'
DECLARE @res int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
    
	UPDATE GT_TYPE SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN NOT IN (0, 5);
	UPDATE GT_TYPE_HIST SET MAINT_SCREEN = 0 WHERE MAINT_SCREEN NOT IN (0, 5);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go