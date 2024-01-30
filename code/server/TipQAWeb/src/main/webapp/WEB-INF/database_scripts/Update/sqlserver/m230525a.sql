/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/25/2023
   versions: 10.0.0.17
      issue: TWJ-8751
       desc: Update JOIN_TEXT of Q_JOIN table for JOIN_TABLE = gwopnwc and Q_TYPE = SFE_WO
*/

DECLARE @filename varchar(10)
select @filename = 'm230525a'
DECLARE @res int

DECLARE @cnt int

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

	-- There is no SQL for SQL Server, this file number is being used for a Oracle only correction.
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go