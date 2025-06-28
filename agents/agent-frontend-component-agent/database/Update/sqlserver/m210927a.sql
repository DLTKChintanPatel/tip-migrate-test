/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/27/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Added DATE_MODIFIED to RSK_TYPE and RSK_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210927a'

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
    
	set @ex = dbo.columnExists('RSK_TYPE', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE ADD DATE_MODIFIED DATETIME NULL;
	end;
	
    set @ex = dbo.columnExists('RSK_TYPE_HIST', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD DATE_MODIFIED DATETIME NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
