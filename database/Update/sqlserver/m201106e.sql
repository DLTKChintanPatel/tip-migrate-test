/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 11/06/2020
   versions: 10.0.0.15
      issue: TWJ-1626
       desc: Updated APPLIES_TO_FRACAS fields to be tfOnly rather than trueOnly.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201106e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 209 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';

	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 275 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';

	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 436 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
