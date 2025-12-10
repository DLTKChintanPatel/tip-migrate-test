/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/14/2019
    versions: WEB
      issue: 
       desc: Add G_WORK_ORDERS_AUDIT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191014b'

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
  if Not exists (select * from sysobjects where name = 'G_WORK_ORDERS_AUDIT')
    CREATE TABLE G_WORK_ORDERS_AUDIT(
		WORK_ORDER nvarchar(50) NOT NULL,
		PART_NUMBER nvarchar(50),
		SUBJOB_NUM nvarchar(10),
		ADDDATE datetime,
		JOBDATE datetime,
		PROJECT nvarchar(50),
		PART_REVISION nvarchar(10),
		PLANNER nvarchar(12),
		R_STATUS nvarchar(1) NOT NULL,
		SCH_COMPLETE_DATE datetime,
		TEMPLATE_ROUTE_CODE_USED nvarchar(32),
		TEMPLATE_ROUTE_REV_USED numeric(10, 0),
		CUSTOMER_ID nvarchar(30),
		WO_PRIORITY numeric(10, 0),
		WO_OFFSET numeric(10, 4),
		SN_PATTERN nvarchar(40),
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		PART_STD_COST numeric(15, 4),
		WORK_ORDER_TYPE nvarchar(10) NOT NULL,
		CONFIG_EFF_DATE datetime,
		BOM_CONFIG_ID nvarchar(20),
		PRODUCT_GROUP nvarchar(10),
		PRODUCT_SUBGROUP nvarchar(10),
		FRACAS_IDENTIFIER nvarchar(15),
		ACTUAL_COST numeric(15, 4),
		WORK_SUPERVISOR nvarchar(8),
		MRP_ROUTE_REV nvarchar(6),
		WO_ROUTING_TEMPLATE nvarchar(50),
		WO_ROUTING_TEMPLATE_REV numeric(10, 0),
		WHO_MODIFIED_ROUTING nvarchar(8),
		DATE_MODIFIED_ROUTING datetime,
		ROUTE_REV numeric(10, 0),
		ROUTING_FROM_HOST nvarchar(1) NOT NULL,
		ACCT_CLASS_CODE nvarchar(20),
		TOTAL_INCURRED_COST numeric(15, 4),
		REPAIR_NUMBER nvarchar(30),
		HOST_MRP_TYPE nvarchar(12),
		HOST_ORGANIZATION nvarchar(10),
		HOST_LAST_IMPORT_DATE datetime,
		WORK_ORDER_NOTE_MTSN numeric(10, 0) NOT NULL,
		ATTACHMENT_GRP numeric(10, 0) NOT NULL,
		WORK_ORDER_STATUS nvarchar(3) NOT NULL,
		ROUTE_TYPE nvarchar(1) NOT NULL,
		ROUTE_RELEASED nvarchar(1) NOT NULL,
		TEMPLATE_ROUTE_NUMBER_USED numeric(10, 0) NOT NULL,
		CONTRACT nvarchar(130),
		FACTORY_CODE nvarchar(10),
		TEMPLATE_ROUTING_SEQ_ID_USED numeric(10, 0),
		G_WORK_ORDERS_PK numeric(10, 0) NOT NULL,
		WAREHOUSE nvarchar(8),
		ORDER_QTY float,
		PLAN_NUMBER numeric(10, 0) DEFAULT 0 NOT NULL,
		PLAN_REVISION numeric(10, 0) DEFAULT 0 NOT NULL,
		ALTERNATE nvarchar(10),
		PLAN_APPROVAL_STATUS nvarchar(8) DEFAULT ('APPROVED'),
		PROJECT_ID numeric(10, 0),
		TASK_ID numeric(10, 0),
		PLANNING_GROUP nvarchar(30),
		COMPLETION_SUBINVENTORY nvarchar(10),
		PLANNING_APPROVAL_TYPE nvarchar(50),
		G_WORK_ORDERS_AUDIT_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
		CONSTRAINT G_WORK_ORDERS_AUDIT_PK PRIMARY KEY (G_WORK_ORDERS_AUDIT_PK)
	)
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191014b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	DECLARE @useNewColumnNames bit = 0;
	IF COL_LENGTH('G_WORK_ORDERS_AUDIT', 'AUDIT_TRAIL_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	if Not exists (select * from sysindexes where name = 'G_WORK_ORDERS_AUDIT001')
	BEGIN
		IF @useNewColumnNames = 1
			CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, AUDIT_TRAIL_REVISION);
		ELSE
			CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, ROUTE_REV);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




