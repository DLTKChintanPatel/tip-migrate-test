/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 14/07/2020
   versions: WEB
      issue: TWJ-576
       desc: Add new column EDIT_DATE_DUE_WO_REVERSE in tables NC_TYPE_EXT and NC_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200714a'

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

	set @ex = dbo.columnExists('NC_TYPE_EXT', 'EDIT_DATE_DUE_WO_REVERSE');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD EDIT_DATE_DUE_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'EDIT_DATE_DUE_WO_REVERSE');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD EDIT_DATE_DUE_WO_REVERSE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go