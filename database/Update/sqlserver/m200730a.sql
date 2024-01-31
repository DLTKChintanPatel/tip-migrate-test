/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/30/2020
   versions: 10.0.0.14
   issue: TWJ-92
   desc:  ADD DATE_MODIFIED AND WHO_MODIFIED IN SN_ASSET_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200730a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

		
	set @ex = dbo.columnExists('SN_ASSET_CUSTOM_DATA', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE SN_ASSET_CUSTOM_DATA ADD DATE_MODIFIED datetime;
	end;
	
   	set @ex = dbo.columnExists('SN_ASSET_CUSTOM_DATA', 'WHO_MODIFIED');
    if @ex < 1
    begin
        ALTER TABLE SN_ASSET_CUSTOM_DATA ADD WHO_MODIFIED nvarchar(8);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go