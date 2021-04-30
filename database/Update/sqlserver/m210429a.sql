/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Set REVISION of G_OPERATION records to 1 when 0.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210429a'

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
    UPDATE G_OPERATION SET REVISION = 1 WHERE REVISION = 0;
      
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go