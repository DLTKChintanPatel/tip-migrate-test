/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 24/06/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table: STG_BOM_UPPER, STG_BOM_LOWER 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190624a'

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
  if Not exists (select * from sysobjects where name = 'STG_BOM_UPPER')
    CREATE TABLE STG_BOM_UPPER (
	  BOM_UPPER_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  UL_PART_NUMBER NVARCHAR(50) NOT NULL,
	  UL_PART_REV NVARCHAR(6),
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  WORK_ORDER NVARCHAR(50),
	  UL_BOM_MTSN NUMERIC(10,0),
	  ATTACHMENT_GRP NUMERIC(10,0) DEFAULT 0 NOT NULL,
	  ALTERNATE NVARCHAR(10),
	  BOM_CONFIG_ID NUMERIC(10,0),
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX),
	  HOST_LAST_IMPORT_DATE DATETIME default getdate() not null,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_MRP_TYPE NVARCHAR(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION NVARCHAR(10)
	);
	
  if Not exists (select * from sysobjects where name = 'STG_BOM_LOWER')
    CREATE TABLE STG_BOM_LOWER (
	  BOM_LOWER_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  BOM_UPPER_ID NUMERIC(10,0) NOT NULL,
	  LL_ORDER NUMERIC(13,6) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  LL_PART_NUMBER NVARCHAR(50) NOT NULL,
	  LL_PART_REV NVARCHAR(6),
	  LL_QUANTITY NUMERIC(14,4),
	  LL_CUST_CODE NVARCHAR(10),
	  LL_REF_DESIGNATOR NVARCHAR(255),
	  TRACE_BY_SERIAL_NUMBER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_LOT_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_DATE_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_RECEIVER_NUMBER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  LL_QTY_TYPE NVARCHAR(1),
	  LL_COMPONENT_FIND_NUMBER NVARCHAR(4),
	  LL_COMPONENT_LN_NUMBER NUMERIC(10,0),
	  LL_COMPONENT_TYPE NVARCHAR(1),
	  LL_COMPONENT_RELEASE NVARCHAR(1) DEFAULT 'T' NOT NULL,
	  LL_COMPONENT_RELEASE_DATE DATETIME,
	  LL_COMPONENT_BOM_CONFIG_ID NVARCHAR(20),
	  LL_MAKE_BUY NVARCHAR(1),
	  LL_EFFECT_START_DATE DATETIME,
	  LL_EFFECT_END_DATE DATETIME,
	  TRACE_BY_UID NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_HEAT_CODE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_WORK_ORDER NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  TRACE_BY_SHELF_LIFE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  LIFE_CYCLE_DURATION NUMERIC(10,0),
	  TIME_CONTROLLED_ITEM NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  SOFTWARE_REQUIRED NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  ITEM_TYPE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  SOFTWARE_TYPE NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  PHANTOM_NEXT_ASSEMBLY NVARCHAR(50),
	  ECP_NUMBER NVARCHAR(30),
	  LL_CUST_MTSN NUMERIC(10,0),
	  ATTACHMENT_GRP NUMERIC(10,0) DEFAULT 0 NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190624a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_BOM_UPPER')
    ALTER TABLE STG_BOM_UPPER add constraint STG_BOM_UPPER_PK primary key (BOM_UPPER_ID);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_BOM_LOWER')
    ALTER TABLE STG_BOM_LOWER add constraint STG_BOM_LOWER_PK primary key (BOM_LOWER_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
