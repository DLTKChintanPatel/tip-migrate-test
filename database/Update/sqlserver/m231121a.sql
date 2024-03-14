/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/21/2023
   versions: 10.18
      issue: 1929559
       desc: TIPWEB GT Module - Update Standard Asset Number Field to query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm231121a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

	UPDATE Q_FIELD
	SET Q_OP_GROUP_NAME = 'trueFalse', DB_FIELD = 'GT_MASTER.CAL_STANDARD', FORCE_UPPER = 'F'
	WHERE ID = 970;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go