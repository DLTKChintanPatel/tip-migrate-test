/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIP Tech team
       date: 01/22/2021
   versions: 
      issue: TWJ-2252, TWJ-2255
       desc: Add STG_INV_TRANSACTIONS table for interfaces
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210122a'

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
	CREATE TABLE STG_INV_TRANSACTIONS (
	  STG_INV_TRANSACTION_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  ORGANIZATION_ID NVARCHAR(20),
	  WAREHOUSE NVARCHAR(15),
	  PART_NUMBER NVARCHAR(50) NOT NULL,
	  UNIT_OF_MEASURE NVARCHAR(10),
	  INVENTORY_ITEM_ID NVARCHAR(50) NOT NULL,
	  PART_DESCRIPTION NVARCHAR(240),
	  PART_REVISION NVARCHAR(20),
	  SUBINVENTORY_CODE NVARCHAR(20) NOT NULL,
	  LOCATOR_ID NUMERIC(19,0),
	  LOCATION_DESCRIPTION NVARCHAR(50),
	  ROW_OR_SHELF NVARCHAR(40),
	  RACK NVARCHAR(40),
	  BIN NVARCHAR(40),
	  PROJECT_ID NUMERIC(19,0),
	  TASK_ID NUMERIC(19,0),
	  SERIAL_NUMBER NVARCHAR(40),
	  SN_LOT_NUMBER NVARCHAR(80),
	  SERIAL_NUMBER_STATUS	NVARCHAR(40),
	  LOT_NUMBER NVARCHAR(80),
	  LOT_EXPIRATION_DATE DATETIME,
	  PLANNING_GROUP NVARCHAR(30),
	  TRANSACTION_QUANTITY NUMERIC(22,10),
	  CREATE_TXN_ID NUMERIC(19,0),
	  LAST_UPDATE_TXN_ID NUMERIC(19,0),
	  HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME DEFAULT GETDATE(),
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX),
	  HOST_MRP_TYPE NVARCHAR(20) DEFAULT 'TIPQA' NOT NULL
    );

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210122a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	ALTER TABLE STG_INV_TRANSACTIONS ADD CONSTRAINT STG_INV_TRANSACTION_PK PRIMARY KEY(STG_INV_TRANSACTION_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
