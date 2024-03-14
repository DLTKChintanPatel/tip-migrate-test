/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/13/2022
   versions: 10.0.0.16
      issue: TWJ-7332
       desc: Create script for GT_INVENTORY_TRANS table (specifically for existing databases created by DBUpdater)
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220113a'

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
	
  if Not exists (select * from sysobjects where name = 'GT_INVENTORY_TRANS')
    CREATE TABLE GT_INVENTORY_TRANS (
      ITEM_NUMBER NVARCHAR(20),
      STOCK_ROOM NVARCHAR(2),
      GTYPE NVARCHAR(4),
      TRANS_QTY NUMERIC(10,0),
      TRANS_DATE DATETIME,
      TRANS_BY NVARCHAR(8),
      WORK_ORDER NVARCHAR(50),
      TRANS_STATUS NVARCHAR(1),
      UNIT_OF_MEASURE NVARCHAR(4),
      BUSINESS_UNIT NVARCHAR(3) NOT NULL,
      COST NUMERIC(15,4),
      EXTENDED_COST NUMERIC(15,4),
      GT_INVENTORY_TRANS_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
      COMMENTS_MTSN NUMERIC(10,0),
      CONSTRAINT GT_INVENTORY_TRANS_PK PRIMARY KEY (GT_INVENTORY_TRANS_PK)
    );

  if Not exists (select * from sys.indexes where name='GT_INVENTORYTRANS1' AND object_id = OBJECT_ID('GT_INVENTORY_TRANS'))
    CREATE INDEX GT_INVENTORYTRANS1 ON GT_INVENTORY_TRANS (ITEM_NUMBER, STOCK_ROOM, GTYPE, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
