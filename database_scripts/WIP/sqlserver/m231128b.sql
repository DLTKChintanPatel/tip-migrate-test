/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/31/2023
   versions: 10.18
      issue: 2016681
       desc: Add new columns in IM_MATERIAL_ALLOCATION table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231128b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'INV_ABREV');
        if @ex < 1
        begin
            ALTER TABLE IM_MATERIAL_ALLOCATION ADD INV_ABREV NVARCHAR(20);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'WAREHOUSE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD WAREHOUSE NVARCHAR(8);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'LOCATION_CODE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD LOCATION_CODE NVARCHAR(60);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'CUSTOMER_CODE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD CUSTOMER_CODE NVARCHAR(20);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'TRANSACTION_TYPE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_TYPE NVARCHAR(1);
        end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go