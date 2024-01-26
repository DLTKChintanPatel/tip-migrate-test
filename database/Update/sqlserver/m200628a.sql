/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2020
   versions: 10.0.0.13
      issue: TWJ-88
       desc: Add Date revised and revised by columns in GModelNumber
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200628a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	set @ex = dbo.columnExists('G_MODEL_NUMBER', 'REVISED_BY');
	if @ex < 1
	begin
    ALTER TABLE G_MODEL_NUMBER ADD REVISED_BY NVARCHAR(8) NULL;
	end;

	set @ex = dbo.columnExists('G_MODEL_NUMBER', 'DATE_REVISED');
	if @ex < 1
	begin
    ALTER TABLE G_MODEL_NUMBER ADD DATE_REVISED DATETIME NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go