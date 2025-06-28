/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/27/2024
   versions: 10.19
   issue: 2260166
   desc:  Fixing DATE_IS_BETWEEN queries for the Date query operation.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm241127a'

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
	
	UPDATE Q_OPERATION SET TEMPLATE = '(col >= snip AND col <= snip2)' WHERE ID = 104;
	
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go