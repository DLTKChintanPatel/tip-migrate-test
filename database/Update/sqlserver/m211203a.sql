/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/03/2021
   versions: 10.0.0.16
      issue: TWJ-6091
       desc: Create new table GT_ASSET_TO_STOCK_ROOM_REL. Added stock room location in TCM_SETUP, TCM_IVENTORY, TCM_IVENTORY_HIST
			AND TCM_TRANSACTION table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211203a'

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


	set @ex = dbo.tableExists('GT_ASSET_TO_STOCK_ROOM_REL');
	if @ex < 1
	begin
		CREATE TABLE GT_ASSET_TO_STOCK_ROOM_REL (
			GT_ASSET_TO_STOCK_ROOM_REL_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			TOOL_NUM NVARCHAR(32) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3)  NOT NULL,
			LOCATION nvarchar(25)  NOT NULL,
			GTYPE nvarchar(4) NOT NULL,
			STOCK_ROOM nvarchar(2) NOT NULL,
			CONSTRAINT GT_ASSET_TO_STOCK_ROOM_REL_PK PRIMARY KEY (GT_ASSET_TO_STOCK_ROOM_REL_PK)
		);

		CREATE UNIQUE INDEX GT_ASSET_TO_STOCK_ROOM_REL001 ON GT_ASSET_TO_STOCK_ROOM_REL (TOOL_NUM, BUSINESS_UNIT, LOCATION, GTYPE, STOCK_ROOM); 
	end;


	set @ex = dbo.columnExists('GT_MASTER', 'USE_ASSET_STOCK_LOC_REL');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER  ADD USE_ASSET_STOCK_LOC_REL NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('TCM_SETUP', 'STOCK_ROOM_LOCATION');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD STOCK_ROOM_LOCATION NVARCHAR(25);
	end;

	set @ex = dbo.columnExists('TCM_SETUP', 'STOCK_ROOM_LOCATION_VALIDATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD STOCK_ROOM_LOCATION_VALIDATE NVARCHAR(1);
	end;

	set @ex = dbo.columnExists('TCM_INVENTORY', 'STOCK_ROOM_LOCATION');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD STOCK_ROOM_LOCATION NVARCHAR(25);
	end;
	
	set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'STOCK_ROOM_LOCATION');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD STOCK_ROOM_LOCATION NVARCHAR(25);
	end;

	set @ex = dbo.columnExists('TCM_TRANSACTION', 'STOCK_ROOM_LOCATION');
	if @ex < 1
	begin
		ALTER TABLE TCM_TRANSACTION ADD STOCK_ROOM_LOCATION NVARCHAR(25);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go