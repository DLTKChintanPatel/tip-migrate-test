/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 06/14/2021
   versions: 10.0.0.16
      issue: TWJ-5296
       desc: Update DISPLAY_KEY for DM Status Query 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210614b'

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

	UPDATE Q_CHOICE SET DISPLAY_KEY = 'WAITING_EVALUATION' WHERE OP_ID = 262 AND Q_VALUE = 'WE';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go

