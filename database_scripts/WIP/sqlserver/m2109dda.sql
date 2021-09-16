/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/xx/2021
   versions: 10.0.0.16
      issue: TWJ-5634
       desc: Added new column 'APPLIES_TO_SN' in 'G_UI_ELEMENTS' table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2109xxx'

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

	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'APPLIES_TO_SN');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_SN NVARCHAR(1) NOT NULL DEFAULT ('F') WITH VALUES;
	end;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go