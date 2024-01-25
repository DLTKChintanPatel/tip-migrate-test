/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Chintan
   date: 12/13/2022
   versions: 10.0.0.17
   issue: TWJ-4692
   desc:  Add new column DFLT_LOCATION_ACCEPT to STG_ITEM_MASTER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221213b'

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

	
	set @ex = dbo.columnExists('STG_ITEM_MASTER', 'DFLT_LOCATION_ACCEPT');
	if @ex < 1
	begin
		ALTER TABLE STG_ITEM_MASTER ADD DFLT_LOCATION_ACCEPT NVARCHAR(60);
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go