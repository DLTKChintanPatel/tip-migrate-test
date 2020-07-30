/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/30/2020
   versions: 10.0.0.14
      issue: TWJ-92
       desc: Added DATE_MODIFIED and WHO_MODIFIED to G_UI_ASSET_SPEC_DATA table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200730b'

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
	
    set @ex = dbo.columnExists('G_UI_ASSET_SPEC_DATA', 'WHO_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ASSET_SPEC_DATA ADD WHO_MODIFIED NVARCHAR(8);
	end;

	set @ex = dbo.columnExists('G_UI_ASSET_SPEC_DATA', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ASSET_SPEC_DATA ADD DATE_MODIFIED DATETIME;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
