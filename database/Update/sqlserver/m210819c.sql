/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/19/2021
   versions: 10.0.0.16
      issue: TWJ-4613
       desc: Added column DOC_REVISION in table NC_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210819c'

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
	
  set @cnt = dbo.columnExists('NC_CUSTOM_DATA', 'DOC_REVISION');
	if @cnt < 1
	begin
		ALTER TABLE NC_CUSTOM_DATA ADD DOC_REVISION NUMERIC(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go