/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/16/2022
   versions: 10.0.0.17
   issue: TWJ-8093
   desc: Added new column ENABLE_EXTERNAL_LINK in G_BUSINESS_UNIT_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220616a'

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

	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'ENABLE_EXTERNAL_LINK');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD ENABLE_EXTERNAL_LINK NVARCHAR(1) NOT NULL DEFAULT 'T' WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go