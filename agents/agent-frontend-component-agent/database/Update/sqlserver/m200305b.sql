/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1634
       desc: Create STG_SN_CONFIG table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200305b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	
	if Not exists (select * from sysobjects where name = 'STG_SN_CONFIG')
	  CREATE TABLE STG_SN_CONFIG (
		STG_SN_CONFIG_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		ECP_NUMBER nvarchar(30),
		ERROR_CODE numeric(1,0),
		ERROR_MSG nvarchar(max),
		BUILD_COMMENT nvarchar(40),
		LL_COMPONENT_BOM_CONFIG_ID nvarchar(20),
		LL_COMPONENT_FIND_NUMBER nvarchar(4),
		COMPONENT_ID numeric(10,0) NOT NULL,
		LL_COMPONENT_LN_NUMBER numeric(10,0),
		LL_COMPONENT_RELEASE nvarchar(1) NOT NULL,
		LL_COMPONENT_RELEASE_DATE datetime,
		COMPONENT_REV numeric(10,0) NOT NULL,
		LL_COMPONENT_TYPE nvarchar(1),
		LL_CUST_CODE nvarchar(10),
		LL_CUST_MTSN numeric(10,0),
		LL_CUSTOMER_REPORTABLE nvarchar(1) NOT NULL,
		DATE_CODE nvarchar(20),
		LL_DRAWING_NUMBER nvarchar(30),
		LL_DRAWING_REV nvarchar(10),
		LL_EFFECT_END_DATE datetime,
		LL_EFFECT_START_DATE datetime,
		HEAT_CODE nvarchar(20),
		ITEM_TYPE nvarchar(1) NOT NULL,
		LIFE_CYCLE_DURATION numeric(10,0),
		LL_LINE_REPLACEABLE_UNIT nvarchar(1) NOT NULL,
		LOT_CODE nvarchar(50),
		LL_MAKE_BUY nvarchar(1),
		LL_ORDER numeric(10,0) NOT NULL,
		PHANTOM_NEXT_ASSEMBLY nvarchar(50),
		LL_PART_NUMBER nvarchar(50),
		LL_QTY_TYPE nvarchar(1),
		LL_QUANTITY numeric(14,4),
		RECEIVER_NUMBER nvarchar(50),
		LL_REF_DESIGNATOR nvarchar(255),
		LL_REV nvarchar(10),
		LL_SERIAL_NUMBER nvarchar(40),
		SOFTWARE_CSC_NAME nvarchar(20),
		SOFTWARE_REQUIRED nvarchar(1) NOT NULL,
		SOFTWARE_TYPE nvarchar(1) NOT NULL,
		SOFTWARE_VERSION nvarchar(20),
		TIME_CONTROLLED_ITEM nvarchar(1) NOT NULL,
		TRACE_CODE nvarchar(60),
		LL_WORK_ORDER nvarchar(50),
		UL_OPERATION nvarchar(15),
		PROGRAM_CODE nvarchar(10),
		R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
		TRACE_BY_HEAT_CODE nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_DATE_CODE nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_LOT_CODE nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_TRACE_CODE nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_RECEIVER_NUMBER nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_SERIAL_NUMBER nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_SHELF_LIFE nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_UID nvarchar(1) DEFAULT 'F' NOT NULL,
		TRACE_BY_WORK_ORDER nvarchar(1) DEFAULT 'F' NOT NULL,
		TRANS_TYPE nvarchar(1) NOT NULL,
		CONFIG_EFF_DATE datetime,
		UL_CONFIG_MTSN numeric(10,0),
		UL_CUSTOMER_REPORTABLE nvarchar(1) NOT NULL,
		UL_DATE_CODE nvarchar(20),
		UL_DRAWING_NUMBER nvarchar(30),
		UL_DRAWING_REV nvarchar(10),
		UL_HEAT_CODE nvarchar(20),
		UL_LINE_REPLACEABLE_UNIT nvarchar(1) NOT NULL,
		UL_LOT_CODE nvarchar(50),
		UL_PART_NUMBER nvarchar(50) NOT NULL,
		UL_QUANTITY numeric(14,4),
		UL_RECEIVER_NUMBER nvarchar(50),
		UL_REV numeric(10,4) NOT NULL,
		UL_SERIAL_NUMBER nvarchar(40),
		UL_SYSTEM_REVISION nvarchar(2),
		UL_SYSTEM_VERSION nvarchar(10),
		UL_TRACE_CODE nvarchar(60),
		UL_WORK_ORDER nvarchar(50) NOT NULL,
		HOST_LAST_MODIFIED_DATE datetime,
		HOST_LAST_IMPORT_DATE datetime DEFAULT getdate() NOT NULL,
		HOST_MRP_TYPE nvarchar(20) DEFAULT 'TIPQA' NOT NULL,
		HOST_ORGANIZATION nvarchar(10),
		CONSTRAINT STG_SN_CONFIG_PK PRIMARY KEY (STG_SN_CONFIG_ID)
	  );
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


