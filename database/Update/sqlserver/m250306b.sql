/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/06/2025
   versions: 10.19
      issue: 2324826
       desc: Updating OP_GROUP_NAME to 'text' in CONDITIONAL_FIELD table where ID = 'caPriority' AND MODULE_TYPE = 'CA'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm250306b'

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
	

	set @ex = dbo.columnExists('CONDITIONAL_FIELD', 'OP_GROUP_NAME');
	if @ex > 0
	begin
	  UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'text' WHERE ID = 'caPriority' AND MODULE_TYPE = 'CA';
	end;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go