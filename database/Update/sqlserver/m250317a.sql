/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 03/17/2025
    versions: 10.19
    issue: 2334873
    desc: Rename the column name in Q_FIELDS Table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250317a'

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

	set @ex = dbo.columnExists('Q_FIELD', 'DISPLAY_KEY');
	if @ex = 1
	begin
		UPDATE Q_FIELD SET DISPLAY_KEY = 'SUPPLIER_NUMBER' WHERE ID = 127;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go