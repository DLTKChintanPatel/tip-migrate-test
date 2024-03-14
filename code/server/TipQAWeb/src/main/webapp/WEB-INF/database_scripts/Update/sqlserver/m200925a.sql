/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1804
       desc: New column APPLIES_TO_APQ in Table G_UI_ELEMENTS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200925a'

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

  set @ex = dbo.columnExists('G_UI_ELEMENTS', 'APPLIES_TO_APQ');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_APQ NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go