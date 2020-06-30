/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Chintan
       date: 06/29/2020
   versions: 10.0.0.13
      issue: TWJ-126
       desc: changed value type [number] of nextEscDate field
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200629a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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


      UPDATE CONDITIONAL_OPERATION SET VALUE_TYPE = 'number' where OP_GROUP_NAME = 'nextEscDate';


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
