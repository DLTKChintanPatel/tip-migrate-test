/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/02/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New column APPLIES_TO_FME in table G_UI_ELEMENTS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210802g'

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

  set @ex = dbo.columnExists('G_UI_ELEMENTS', 'APPLIES_TO_FME');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_FME NVARCHAR(1) NOT NULL DEFAULT ('F') WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go