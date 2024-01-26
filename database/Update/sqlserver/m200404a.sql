/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: pkk
       date: 04/04/2020
   versions: 10.0.0.11
      issue: 40431
       desc: Problem with 'field not empty' in QueryBuilder
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200404a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	
	  update q_operation
	  set template = '(col is not null and col != '''')'
	  where id in ('6', '26', '36', '46');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
