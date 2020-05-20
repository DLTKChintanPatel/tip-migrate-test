/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
   versions: 
      issue: 
       desc: Add G_SN_TRANSACTIONS table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190917b'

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
  if Not exists (select * from sysobjects where name = 'G_SN_TRANSACTIONS')
    CREATE TABLE G_SN_TRANSACTIONS (
	  G_SN_TRANSACTIONS_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  HOST_ORGANIZATION NVARCHAR(20),
	  BUSINESS_UNIT NVARCHAR(3)	NOT NULL,
	  WAREHOUSE NVARCHAR(8),
	  PART_NUMBER NVARCHAR(50) NOT NULL,
	  PART_DESC NVARCHAR(240),
	  PART_DESC2 NVARCHAR(240),
	  UNIT_OF_MEASURE NVARCHAR(3),	
	  PART_REVISION NVARCHAR(3),
	  SUBINVENTORY NVARCHAR(20) NOT NULL,
	  LOCATOR_ID NUMERIC(10,0),
	  LOCATION_DESCRIPTION NVARCHAR(50),
	  ROW NVARCHAR(40),
	  RACK NVARCHAR(40),
	  BIN NVARCHAR(40),
	  PROJECT_ID NVARCHAR(40),
	  TASK_ID NVARCHAR(40),
	  DELIMITER NVARCHAR(1),
	  LOCATOR NVARCHAR(204),
	  SERIALNUM NVARCHAR(40) NOT NULL,
	  LOT_NUMBER NVARCHAR(80),
	  TRANSACTION_QUANTITY NVARCHAR(1),
	  PLANNING_GROUP NVARCHAR(30),
	  R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A',
	  HOST_LAST_IMPORT_DATE DATETIME,
	  HOST_MRP_TYPE NVARCHAR(24)
	);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190917b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_SN_TRANSACTIONS_PK')
    Alter Table G_SN_TRANSACTIONS_PK Add Constraint G_SN_TRANSACTIONS_PK Primary Key (G_SN_TRANSACTIONS_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
