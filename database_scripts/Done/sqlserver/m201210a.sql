/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 12/08/2020
   versions: 10.0.0.15
      issue: TWJ-1755
       desc: Removing Frequency type null query and changing use as test station to tf only
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201210ac'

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
	
	begin
		update Q_FIELD set Q_OP_GROUP_NAME = 'tfOnly' WHERE ID = 993;
	end;
	
	begin
		delete from Q_OPERATION WHERE ID = 335;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go