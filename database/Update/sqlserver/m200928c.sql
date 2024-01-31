/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 09/28/2020
   versions: 10.0.0.15
      issue: TWJ-1701
       desc: Add ALLOW_MASS_UPDATE_RI to RI_PWADMIN table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200928c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.columnExists('RI_PWADMIN', 'ALLOW_MASS_UPDATE_RI');
	if @ex < 1
	begin
		ALTER TABLE RI_PWADMIN ADD ALLOW_MASS_UPDATE_RI NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
