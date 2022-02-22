/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/22/2022
   versions: 10.0.0.17
      issue: TWJ-6397
       desc: Added new column ACTIVATE_AC_BY_PROG_CODE in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220222a'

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
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'ACTIVATE_AC_BY_PROG_CODE');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD ACTIVATE_AC_BY_PROG_CODE nvarchar(1) DEFAULT 'F' WITH VALUES NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go