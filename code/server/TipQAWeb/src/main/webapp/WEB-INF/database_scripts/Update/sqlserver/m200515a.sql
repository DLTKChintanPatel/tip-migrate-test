/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/27/2019
   versions: WEB
      issue: 41063
       desc: 

*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200515a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.12';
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
	
	UPDATE G_PROJECT_TASK SET R_STATUS = 'A' WHERE R_STATUS IN ('C', 'E');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go