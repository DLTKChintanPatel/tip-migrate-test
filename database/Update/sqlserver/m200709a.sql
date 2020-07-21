/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/09/2020
   versions: 10.0.0.14
      issue: TQ-638
       desc: Add error code and error msg columns in StgBomLower
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200709a'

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

	set @ex = dbo.columnExists('STG_BOM_LOWER', 'ERROR_CODE');
	if @ex < 1
	begin
    ALTER TABLE STG_BOM_LOWER ADD ERROR_CODE NUMERIC(1,0) NULL;
	end;

	set @ex = dbo.columnExists('STG_BOM_LOWER', 'ERROR_MSG');
	if @ex < 1
	begin
    ALTER TABLE STG_BOM_LOWER ADD ERROR_MSG NVARCHAR(MAX) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go