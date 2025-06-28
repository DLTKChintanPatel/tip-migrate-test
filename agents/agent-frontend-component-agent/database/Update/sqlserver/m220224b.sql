/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7578
       desc: Update Template of Q_OPERATION table for Text not containing, 
			text does not start with, text does not end with snippets.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220224b'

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
	
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''snip%'' or col is null)' WHERE ID = 7;
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip%'' or col is null)' WHERE ID = 8;
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip'' or col is null)' WHERE ID = 9;
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''snip%'' or col is null)' WHERE ID = 37;
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip%'' or col is null)' WHERE ID = 38;
	UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip'' or col is null)' WHERE ID = 39;
		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go