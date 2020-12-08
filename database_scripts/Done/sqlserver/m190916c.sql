/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/16/2019
    versions: WEB
      issue: 
       desc: Bring over G_ITEM_MASTER_EXT db changes from GD OTS so we can add on from here and add new fields to G_ITEM_MASTER_EXT and TCM_INVENTORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190916c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	IF COL_LENGTH('G_ITEM_MASTER_EXT','PLANNING_APPROVAL_TYPE') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD PLANNING_APPROVAL_TYPE NVARCHAR(50);
	IF COL_LENGTH('G_ITEM_MASTER_EXT','MANUFACTURING_PLAN_REQUIRED') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD MANUFACTURING_PLAN_REQUIRED NVARCHAR(1);
	IF COL_LENGTH('G_ITEM_MASTER_EXT','TRACE_BY_INVENTORY_ITEM_NUMBER') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD TRACE_BY_INVENTORY_ITEM_NUMBER NVARCHAR(1) DEFAULT 'F';
	IF COL_LENGTH('G_ITEM_MASTER_EXT','COOLER_LIFE_MINUTES') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_MINUTES NUMERIC(10,0);
	IF COL_LENGTH('G_ITEM_MASTER_EXT','COOLER_LIFE_WARNING_MINUTES') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_WARNING_MINUTES NUMERIC(10,0);
	IF COL_LENGTH('G_ITEM_MASTER_EXT','TCM_OVER_CONSUMPTION_VLD') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD TCM_OVER_CONSUMPTION_VLD NVARCHAR(1);
	IF COL_LENGTH('G_ITEM_MASTER_EXT','SEND_BUYER_MAT_OVER_CONS_NOTIF') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD SEND_BUYER_MAT_OVER_CONS_NOTIF NVARCHAR(1);
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'REQUIRE_MANUFACTURE_DATE');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD REQUIRE_MANUFACTURE_DATE NVARCHAR(1) DEFAULT 'F';	
	end;
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'WARN_DAYS_PAST_MANUFACTURE');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD WARN_DAYS_PAST_MANUFACTURE NUMERIC(10,0) DEFAULT 0;	
	end;
	
	
	set @ex = dbo.columnExists('TCM_INVENTORY', 'MANUFACTURE_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD MANUFACTURE_DATE DATE;	
	end;
	
	
	set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'MANUFACTURE_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD MANUFACTURE_DATE DATE;	
	end;
		
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190916c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_ITEM_MASTER_EXT SET TCM_OVER_CONSUMPTION_VLD = 'N' WHERE TCM_OVER_CONSUMPTION_VLD IS NULL;
    UPDATE G_ITEM_MASTER_EXT SET SEND_BUYER_MAT_OVER_CONS_NOTIF = 'F' WHERE SEND_BUYER_MAT_OVER_CONS_NOTIF IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
