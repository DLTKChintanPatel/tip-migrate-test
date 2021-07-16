/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date:
    versions: '10.0.0.16'
       issue: TWJ-5584
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = ''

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
	set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'SN_CUSTOM_DATA');
	if @ex < 1
	begin
		ALTER TABLE SN_CUSTOM_DATA ADD SN_CUSTOM_DATA nvarchar(1);
		UPDATE SN_CUSTOM_DATA SET R_STATUS = 'A'
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
	
end
go
