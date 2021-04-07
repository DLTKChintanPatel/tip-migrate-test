/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 03/23/2021
   versions: 10.0.0.16
   issue: TWJ-4554
   desc: Increase field size for LL_DESIGN_REVISION to 20 in SN_LOWER_LEVEL table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210323a'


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
	
	set @res = dbo.columnExists('SN_LOWER_LEVEL', 'LL_DESIGN_REVISION');
	if @res > 0
	begin
		ALTER TABLE SN_LOWER_LEVEL ALTER COLUMN LL_DESIGN_REVISION NVARCHAR(20);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go