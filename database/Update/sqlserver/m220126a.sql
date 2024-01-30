/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/26/2022
   versions: WEB
      issue: TWJ-6513
       desc: Updated Q_FIELD record for Container field.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220126a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
    
    UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'text' WHERE ID = 751 AND DISPLAY_KEY = 'CONTAINER';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
