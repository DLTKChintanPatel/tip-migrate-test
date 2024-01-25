/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: 7.10.10
      issue: TQ-96
       desc: Add new table STG_WO_PICK_LIST
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190715c'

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
  if Not exists (select * from sysobjects where name = 'STG_WO_PICK_LIST')
    CREATE TABLE STG_WO_PICK_LIST (
	  WO_PICK_LIST_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  WORK_ORDER nvarchar(50) NOT NULL,
	  PICKLIST_SEQ_NO numeric(14,4) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  COMPONENT nvarchar(50) NOT NULL,
	  COMPONENT_DESC nvarchar(75),
	  COMPONENT_REV nvarchar(10),
	  WAREHOUSE nvarchar(8),
	  OPERATION nvarchar(15),
	  FLOOR_STOCK_CODE nvarchar(1),
	  STOCK_LOCATION nvarchar(7),
	  QTY_REQUIRED numeric(14,4),
	  QTY_ISSUED numeric(14,4),
	  BATCH_LOT_CODE nvarchar(50),
	  DATE_CODE nvarchar(20),
	  RECEIVER_NUMBER nvarchar(50),
	  SERIAL_NUMBER nvarchar(40),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max),
	  HEAT_CODE nvarchar(20),
	  LOWER_WORK_ORDER nvarchar(50),
	  LL_COMPONENT_BOM_CONFIG_ID nvarchar(20),
	  HOST_LAST_IMPORT_DATE datetime default getdate() not null,
	  HOST_LAST_MODIFIED_DATE datetime,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10)
	);
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WO_PICK_LIST')
    ALTER TABLE STG_WO_PICK_LIST ADD CONSTRAINT STG_WO_PICK_LIST_PK PRIMARY KEY (WO_PICK_LIST_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	

