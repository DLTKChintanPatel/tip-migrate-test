/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6386
       desc: Add new columns in STG_INV_TRANSACTIONS, G_LOT_TRANSACTIONS, G_SN_TRANSACTIONS, G_HOST_TRANS table for Deltek Inventory agent
*/

DECLARE @filename varchar(10)
select @filename = 'm211206i'
DECLARE @res int

DECLARE @ex int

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
	
	------------------------ STG_INV_TRANSACTIONS --------------------------
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'INV_ABREV');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD INV_ABREV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'RAW_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD RAW_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'SUB_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD SUB_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'COM_STOCK_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD COM_STOCK_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'COMMON_STOCK_FL');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD COMMON_STOCK_FL NVARCHAR(1);
	END;
	
	SET @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'MRP_OP');
	IF @ex < 1
	BEGIN
		ALTER TABLE STG_INV_TRANSACTIONS ADD MRP_OP NVARCHAR(1);
	END;
	
	------------------------ G_LOT_TRANSACTIONS --------------------------
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'INV_ABREV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD INV_ABREV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'RAW_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD RAW_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'SUB_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD SUB_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'COM_STOCK_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD COM_STOCK_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'COMMON_STOCK_FL');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD COMMON_STOCK_FL NVARCHAR(1);
	END;
	
	SET @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'MRP_OP');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_LOT_TRANSACTIONS ADD MRP_OP NVARCHAR(1);
	END;
	
	------------------------ G_SN_TRANSACTIONS --------------------------
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'INV_ABREV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD INV_ABREV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'RAW_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD RAW_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'SUB_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD SUB_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'COM_STOCK_INV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD COM_STOCK_INV NVARCHAR(20);
	END;
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'COMMON_STOCK_FL');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD COMMON_STOCK_FL NVARCHAR(1);
	END;
	
	SET @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'MRP_OP');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_SN_TRANSACTIONS ADD MRP_OP NVARCHAR(1);
	END;
	
	------------------------ G_HOST_TRANS --------------------------
	
	SET @ex = dbo.columnExists('G_HOST_TRANS', 'INV_ABBREV');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_HOST_TRANS ADD INV_ABBREV NVARCHAR(20);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go