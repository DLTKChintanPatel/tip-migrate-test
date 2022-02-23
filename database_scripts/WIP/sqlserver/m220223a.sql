/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/23/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Change G_Operation_Ext table's INSPECT_EMAIL_TEMPLT to ACTION_ITEM_EMAIL_TEMPLT.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220223a'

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
	

	set @ex = dbo.columnExists('G_OPERATION_EXT', 'INSPECT_EMAIL_TEMPLT');
	if @ex = 1
	begin
		EXEC sp_rename 'G_OPERATION_EXT.INSPECT_EMAIL_TEMPLT', 'ACTION_ITEM_EMAIL_TEMPLT', 'COLUMN';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go