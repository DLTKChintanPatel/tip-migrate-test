/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for ITEM_MASTER
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'STG_ITEM_MASTER')
    CREATE TABLE STG_ITEM_MASTER (
	  ITEM_MASTER_ID NUMERIC(10,0) identity(1,1) not null,
	  PART_NUMBER NVARCHAR(50) NOT NULL,
	  PART_DESC NVARCHAR(240),
	  WAREHOUSE NVARCHAR(8),
	  COMM_REF_NUM NVARCHAR(81),
	  PART_DESC2 NVARCHAR(240),
	  PART_STD_COST numeric(15,4),
	  CLASS_CODE NVARCHAR(6),
	  INV_CODE NVARCHAR(30),
	  PART_BUYER NVARCHAR(12),
	  PART_PLANNER NVARCHAR(12),
	  PROD_GROUP NVARCHAR(16),
	  SHELF_LIFE numeric(10,0),
	  PATTERN_NUMBER NVARCHAR(40),
	  PART_GROUP NVARCHAR(20),
	  FACTORY_CODE NVARCHAR(10),
	  PART_REVISION NVARCHAR(10),
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TRACE_BY_SERIAL_NUMBER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_LOT_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_DATE_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_RECEIVER_NUMBER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  UNIT_OF_MEASURE NVARCHAR(4),
	  MODEL_NUMBER NVARCHAR(50),
	  ITEM_MAKE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  ITEM_BUY NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  INSP_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  RI_PLANNING_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  DESIGN_AUTHORITY NVARCHAR(10),
	  TRACE_BY_HEAT_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_TRACE_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  AUTO_GEN_SERIAL_NUMBER NVARCHAR(1) DEFAULT 'O' NOT NULL,
	  STARTING_SERIAL_NUMBER NVARCHAR(40),
	  LAST_SERIAL_NUMBER_USED NVARCHAR(40),
	  PART_FAMILY NVARCHAR(50),
	  PART_CRITICALITY_CODE NVARCHAR(15),
	  ITEM_CFE_GFE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PROPRIETARY NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  COUNTRY_CODE NVARCHAR(3),
	  TRACE_BY_UID NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  DRAWING_NUMBER NVARCHAR(30),
	  TRACE_BY_WORK_ORDER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  CONFIGURATION_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_OPEN_IP NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_OPEN_NC NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_MISSING_CONFIG NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_INCOMP_CONFIG NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_DEVICE_CONFIG NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PRVNT_WO_CLOSE_ROUTED_QTY NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  ENDING_SERIAL_NUMBER NVARCHAR(40),
	  TRACE_BY_SHELF_LIFE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  LIFE_CYCLE_DURATION numeric(10,0) NULL,
	  TIME_CONTROLLED_ITEM NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  SOFTWARE_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  HAZMAT_CONTROLLED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  MSDS_NUMBER NVARCHAR(10),
	  NATIONAL_STOCK_NUMBER NVARCHAR(15),
	  ITEM_TYPE NVARCHAR(1) DEFAULT 'E' NOT NULL,
	  SOFTWARE_TYPE NVARCHAR(1) DEFAULT 'N' NOT NULL,
	  LINE_REPLACEABLE_UNIT NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  MSL_LEVEL NVARCHAR(2) DEFAULT '1' NOT NULL,
	  PRODUCT_SUBGROUP NVARCHAR(10),
	  COTS_ITEM NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  EXTERNALLY_MANAGED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  ERROR_CODE numeric(1,0) NULL,
	  ERROR_MSG NVARCHAR(MAX),
	  HOST_LAST_IMPORT_DATE DATETIME default getdate() not null,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_MRP_TYPE NVARCHAR(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION NVARCHAR(10)	
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_ITEM_MASTER')
    alter table STG_ITEM_MASTER add constraint STG_ITEM_MASTER_PK primary key (ITEM_MASTER_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
