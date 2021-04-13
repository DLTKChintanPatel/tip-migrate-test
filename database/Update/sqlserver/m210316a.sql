/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 12/03/2021
   versions: 10.0.0.16
   issue: TWJ-4317
   desc:  ADD Field UL_INVENTORY_ITEM_NUMBER,LL_INVENTORY_ITEM_NUMBER,LL_CONTAINER,
			LL_SHELF_LIFE_EXPIRATION,LL_SHELF_LIFE_WIP_EXPIRATION,LL_ISSUED_QUANTITY,LL_STEP_ORDER in the table STG_SN_CONFIG
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210316a'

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
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'UL_INVENTORY_ITEM_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE STG_SN_CONFIG ADD UL_INVENTORY_ITEM_NUMBER nvarchar(60);
    end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_INVENTORY_ITEM_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE STG_SN_CONFIG ADD LL_INVENTORY_ITEM_NUMBER nvarchar(60);
    end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_CONTAINER');
    if @ex < 1
    begin
        ALTER TABLE STG_SN_CONFIG ADD LL_CONTAINER nvarchar(50);
    end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_SHELF_LIFE_EXPIRATION');
	if @ex < 1
	begin
		ALTER TABLE STG_SN_CONFIG ADD LL_SHELF_LIFE_EXPIRATION datetime;
	end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_SHELF_LIFE_WIP_EXPIRATION');
	if @ex < 1
	begin
		ALTER TABLE STG_SN_CONFIG ADD LL_SHELF_LIFE_WIP_EXPIRATION datetime;
	end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_ISSUED_QUANTITY');
	if @ex < 1
	begin
		ALTER TABLE STG_SN_CONFIG ADD LL_ISSUED_QUANTITY numeric(16,6);
	end;
	
	set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_STEP_ORDER');
	if @ex < 1
	begin
		ALTER TABLE STG_SN_CONFIG ADD LL_STEP_ORDER numeric(10,0);
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go