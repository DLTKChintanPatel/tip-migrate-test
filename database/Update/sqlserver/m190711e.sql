/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 07/11/2019
    versions: WEB
      issue: 37146
       desc: Correct issue where SM query builder wasn't loading the Audit Type list
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190711e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'amType' WHERE ID = 22;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go