/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 11/16/2020
   versions: 10.0.0.15
      issue: TWJ-978
       desc: Update STG_BOM_LOWER, STG_SN_CONFIG, SN_BOM_LOWER, and SN_LOWER_LEVEL to include LL_SUPPLY_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201116a'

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

    set @res = dbo.columnExists('STG_BOM_LOWER', 'LL_SUPPLY_TYPE');
    if @res < 1
    begin
        ALTER TABLE STG_BOM_LOWER ADD LL_SUPPLY_TYPE NVARCHAR(80) NULL;
    end;

	set @res = dbo.columnExists('STG_SN_CONFIG', 'LL_SUPPLY_TYPE');
    if @res < 1
    begin
        ALTER TABLE STG_SN_CONFIG ADD LL_SUPPLY_TYPE NVARCHAR(80) NULL;
    end;

	set @res = dbo.columnExists('SN_BOM_LOWER', 'LL_SUPPLY_TYPE');
    if @res < 1
    begin
        ALTER TABLE SN_BOM_LOWER ADD LL_SUPPLY_TYPE NVARCHAR(80) NULL;
    end;

	set @res = dbo.columnExists('SN_LOWER_LEVEL', 'LL_SUPPLY_TYPE');
    if @res < 1
    begin
        ALTER TABLE SN_LOWER_LEVEL ADD LL_SUPPLY_TYPE NVARCHAR(80) NULL;
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
