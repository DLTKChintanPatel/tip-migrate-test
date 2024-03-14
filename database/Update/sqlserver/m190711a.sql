/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for serial number interface
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190711a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'STG_SERIAL_NUM')
    CREATE TABLE STG_SERIAL_NUM (
		SERIAL_NUM_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		RECEIVER_NUM NVARCHAR(50) NOT NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		SERIAL_NUMBER NVARCHAR(40) ,
		R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
		DATE_CODE NVARCHAR(20),
		QUANTITY NUMERIC(14,4),
		LOT_CODE NVARCHAR(50),
		TRANS_TYPE NVARCHAR(1),
		HEAT_CODE NVARCHAR(20),
		ERROR_CODE NUMERIC(1,0),
		ERROR_MSG NVARCHAR(MAX),
		SYSTEM_LOT NVARCHAR(30),
		MANUFACTURER NVARCHAR(25),
		HOST_LAST_MODIFIED_DATE DATETIME,
		HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
		HOST_MRP_TYPE NVARCHAR(20)  DEFAULT 'TIPQA' NOT NULL,
		HOST_ORGANIZATION NVARCHAR(10),
		SHELF_LIFE_EXPIRE DATETIME,
		ACTION NVARCHAR(1),
		HOST_ORDER_NUMBER NVARCHAR(50)
	);
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_SERIAL_NUM')
    ALTER TABLE STG_SERIAL_NUM ADD CONSTRAINT STG_SERIAL_NUM_PK PRIMARY KEY(SERIAL_NUM_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	
