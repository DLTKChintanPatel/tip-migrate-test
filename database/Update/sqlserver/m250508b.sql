/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 05/08/2025
   version: 10.19.2
   issue:2368724
   desc: Add column SN_ASSET_CUSTOM_DATA_PK to GT_MASTER_USAGE table.       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250508b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.2';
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

	set @ex = dbo.columnExists('GT_MASTER_USAGE', 'SN_ASSET_CUSTOM_DATA_PK');
	if @ex < 1
	begin
	  ALTER TABLE GT_MASTER_USAGE ADD SN_ASSET_CUSTOM_DATA_PK numeric(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
