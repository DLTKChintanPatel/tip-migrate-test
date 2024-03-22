/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/27/2024
   versions: 10.18.1
      issue: 1922044
       desc: Add columns to enforce required value in "Customer NC Number", "Sales Order number",
             "Sales order Line number", "End Item Serial number" fields in NC_TYPE, and NC_TYPE_HIST tables.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm240327c';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	SET @ex = dbo.columnExists('NC_TYPE_EXT', 'FORCE_CUST_NC_NUM');
	IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT ADD FORCE_CUST_NC_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

	SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'FORCE_CUST_NC_NUM');
	IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_CUST_NC_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT', 'FORCE_SALES_ORDER_NUM');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT ADD FORCE_SALES_ORDER_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'FORCE_SALES_ORDER_NUM');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_SALES_ORDER_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT', 'FORCE_SALES_ORDER_LINE_NUM');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT ADD FORCE_SALES_ORDER_LINE_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'FORCE_SALES_ORDER_LINE_NUM');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_SALES_ORDER_LINE_NUM NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT', 'FORCE_END_ITEM_SN');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT ADD FORCE_END_ITEM_SN NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;

    SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'FORCE_END_ITEM_SN');
    IF @ex < 1
        BEGIN
            ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_END_ITEM_SN NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
        END;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
