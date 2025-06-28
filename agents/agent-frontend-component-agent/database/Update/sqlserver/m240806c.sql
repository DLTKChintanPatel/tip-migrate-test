/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.18.6
      issue: 2218607
       desc: New Table GT_CONSUMABLE_USE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240806c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.6';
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

	set @ex = dbo.tableExists('GT_CONSUMABLE_USE');
	if @ex < 1
	begin
      CREATE TABLE GT_CONSUMABLE_USE (
        ITEM_NUMBER nvarchar(20),
        STOCK_ROOM nvarchar(2),
        GTYPE nvarchar(4),
        OUT_EMPLOYEE nvarchar(8),
        OUT_QTY numeric(10,0),
        OUT_DATE datetime NULL,
        IN_EMPLOYEE nvarchar(8),
        IN_QTY numeric(10,0),
        IN_DATE datetime NULL,
        CONSUME_MTSN numeric(10,0),
        WORK_ORDER nvarchar(50),
        LOCATION nvarchar(60),
        PROJECT nvarchar(50),
        CONSUMABLE_STATUS nvarchar(1),
        CONS_USE_SN numeric(10,0) NOT NULL,
        UNIT_OF_MEASURE nvarchar(4),
        ISSUED_TO_LOCATION nvarchar(20),
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        CONTRACT nvarchar(130),
        GT_CONSUMABLE_USE_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT GT_CONSUMABLE_USE_PK PRIMARY KEY (GT_CONSUMABLE_USE_PK)
	);
	end;

	set @ex = dbo.indexExists('GT_CONSUMABLE_USE', 'GT_CONSUMABLE_USE1');
	if @ex < 1
	begin
    CREATE UNIQUE INDEX GT_CONSUMABLE_USE1 ON GT_CONSUMABLE_USE (CONS_USE_SN, BUSINESS_UNIT);
	end;

  set @ex = dbo.indexExists('GT_CONSUMABLE_USE', 'GT_CONSUMABLE_USE2');
  if @ex < 1
  begin
    CREATE INDEX GT_CONSUMABLE_USE2 ON GT_CONSUMABLE_USE (ITEM_NUMBER, STOCK_ROOM, GTYPE);
  end;

  set @ex = dbo.indexExists('GT_CONSUMABLE_USE', 'GT_CONSUMABLE_USE003');
  if @ex < 1
  begin
    CREATE INDEX GT_CONSUMABLE_USE003 ON GT_CONSUMABLE_USE (STOCK_ROOM, GTYPE, BUSINESS_UNIT);
  end;
    
    

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go