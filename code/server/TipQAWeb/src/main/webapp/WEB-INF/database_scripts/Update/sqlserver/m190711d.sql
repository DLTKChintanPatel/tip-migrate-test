/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for receiver interface
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190711d'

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
  if Not exists (select * from sysobjects where name = 'STG_RECEIVER')
    CREATE TABLE STG_RECEIVER (
	  RECEIVER_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  RECEIVER_NUM NVARCHAR(50) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  PART_NUMBER NVARCHAR(50),
	  PART_REVISION NVARCHAR(10),
	  SUPPLIER NVARCHAR(30),
	  MANUFACTURER NVARCHAR(25),
	  PROJECT NVARCHAR(50),
	  PO_NUMBER NVARCHAR(20),
	  LINE_NUMBER NUMERIC(10,0),
	  COMM_REF_NUM NVARCHAR(81),
	  HOST_ORDER_NUMBER NVARCHAR(50),
	  INSP_REQUIRED NVARCHAR(1),
	  LOT_QTY NUMERIC(14,4),
	  DATE_REC DATETIME,
	  DUE_DATE DATETIME,
	  PURCH_PRICE NUMERIC(15,4),
	  FACTORY_CODE NVARCHAR(10),
	  LOCATION NVARCHAR(20),
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  WAREHOUSE NVARCHAR(8),
	  DATE_COMPLETED DATETIME,
	  PART_BUYER NVARCHAR(12),
	  HOST_PO_KEY NUMERIC(10,0),
	  SITE_CODE NVARCHAR(15),
	  UNIT_OF_MEASURE NVARCHAR(4),
	  INSP_PRIORITY NVARCHAR(1),
	  MFG_PART_NUMBER NVARCHAR(50),
	  SUPPLIER_PART_NUMBER NVARCHAR(50),
	  RECEIPT_LINE NUMERIC(10,0),
	  CUSTOMER_NUMBER NVARCHAR(30),
	  ATTACHMENT_GRP NUMERIC(10,0) DEFAULT 0 NOT NULL,
	  ATTACHMENT_ONLY_UPDATE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  RELEASE_NUM NUMERIC(10,0),
	  RECEIPT_NUM NVARCHAR(20),
	  INSP_ORIGIN NVARCHAR(1),
	  TRANSACTION_TYPE NVARCHAR(12),
	  PARENT_TRANSACTION_ID NVARCHAR(50),
	  LOT_NUMBER NVARCHAR(50),
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_MRP_TYPE NVARCHAR(20) DEFAULT 'TIPQA' NOT NULL,
	  HOST_ORGANIZATION NVARCHAR(10),
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX),
	  SHIPMENT_NUM NUMERIC(10,0),
	  WORK_ORDER NVARCHAR(50),
	  STEP_ORDER  NUMERIC(10,0),
	  STEP_ORDER_DESC NVARCHAR(60)
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_RECEIVER')
    ALTER TABLE STG_RECEIVER ADD CONSTRAINT STG_RECEIVER_PK PRIMARY KEY(RECEIVER_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	
