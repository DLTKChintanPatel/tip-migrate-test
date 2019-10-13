/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/13/2019
    versions: WEB
      issue: 
       desc: Add G_WORK_ORDERS_AUDIT table
*/

CREATE TABLE [G_WORK_ORDERS_AUDIT](
	[WORK_ORDER] [nvarchar](50) NOT NULL,
	[PART_NUMBER] [nvarchar](50) NULL,
	[SUBJOB_NUM] [nvarchar](10) NULL,
	[ADDDATE] [datetime] NULL,
	[JOBDATE] [datetime] NULL,
	[PROJECT] [nvarchar](50) NULL,
	[PART_REVISION] [nvarchar](10) NULL,
	[PLANNER] [nvarchar](12) NULL,
	[R_STATUS] [nvarchar](1) NOT NULL,
	[SCH_COMPLETE_DATE] [datetime] NULL,
	[TEMPLATE_ROUTE_CODE_USED] [nvarchar](32) NULL,
	[TEMPLATE_ROUTE_REV_USED] [numeric](10, 0) NULL,
	[CUSTOMER_ID] [nvarchar](30) NULL,
	[WO_PRIORITY] [numeric](10, 0) NULL,
	[WO_OFFSET] [numeric](10, 4) NULL,
	[SN_PATTERN] [nvarchar](40) NULL,
	[BUSINESS_UNIT] [nvarchar](3) NOT NULL,
	[PART_STD_COST] [numeric](15, 4) NULL,
	[WORK_ORDER_TYPE] [nvarchar](10) NOT NULL,
	[CONFIG_EFF_DATE] [datetime] NULL,
	[BOM_CONFIG_ID] [nvarchar](20) NULL,
	[PRODUCT_GROUP] [nvarchar](10) NULL,
	[PRODUCT_SUBGROUP] [nvarchar](10) NULL,
	[FRACAS_IDENTIFIER] [nvarchar](15) NULL,
	[ACTUAL_COST] [numeric](15, 4) NULL,
	[WORK_SUPERVISOR] [nvarchar](8) NULL,
	[MRP_ROUTE_REV] [nvarchar](6) NULL,
	[WO_ROUTING_TEMPLATE] [nvarchar](50) NULL,
	[WO_ROUTING_TEMPLATE_REV] [numeric](10, 0) NULL,
	[WHO_MODIFIED_ROUTING] [nvarchar](8) NULL,
	[DATE_MODIFIED_ROUTING] [datetime] NULL,
	[ROUTE_REV] [numeric](10, 0) NULL,
	[ROUTING_FROM_HOST] [nvarchar](1) NOT NULL,
	[ACCT_CLASS_CODE] [nvarchar](20) NULL,
	[TOTAL_INCURRED_COST] [numeric](15, 4) NULL,
	[REPAIR_NUMBER] [nvarchar](30) NULL,
	[HOST_MRP_TYPE] [nvarchar](12) NULL,
	[HOST_ORGANIZATION] [nvarchar](10) NULL,
	[HOST_LAST_IMPORT_DATE] [datetime] NULL,
	[WORK_ORDER_NOTE_MTSN] [numeric](10, 0) NOT NULL,
	[ATTACHMENT_GRP] [numeric](10, 0) NOT NULL,
	[WORK_ORDER_STATUS] [nvarchar](3) NOT NULL,
	[ROUTE_TYPE] [nvarchar](1) NOT NULL,
	[ROUTE_RELEASED] [nvarchar](1) NOT NULL,
	[TEMPLATE_ROUTE_NUMBER_USED] [numeric](10, 0) NOT NULL,
	[CONTRACT] [nvarchar](130) NULL,
	[FACTORY_CODE] [nvarchar](10) NULL,
	[TEMPLATE_ROUTING_SEQ_ID_USED] [numeric](10, 0) NULL,
	[G_WORK_ORDERS_PK] [numeric](10, 0) NOT NULL,
	[WAREHOUSE] [nvarchar](8) NULL,
	[ORDER_QTY] [float] NULL,
	[PLAN_NUMBER] [numeric](10, 0) NOT NULL DEFAULT ((0)),
	[PLAN_REVISION] [numeric](10, 0) NOT NULL DEFAULT ((0)),
	[ALTERNATE] [nvarchar](10) NULL,
	[PLAN_APPROVAL_STATUS] [nvarchar](8) NULL DEFAULT ('APPROVED'),
	[PROJECT_ID] [numeric](10, 0) NULL,
	[TASK_ID] [numeric](10, 0) NULL,
	[PLANNING_GROUP] [nvarchar](30) NULL,
	[COMPLETION_SUBINVENTORY] [nvarchar](10) NULL,
	[PLANNING_APPROVAL_TYPE] [nvarchar](50) NULL,
    [G_WORK_ORDERS_AUDIT_PK] [numeric](10, 0) IDENTITY(1,1) NOT NULL,
    CONSTRAINT [G_WORK_ORDERS_AUDIT_PK] PRIMARY KEY ([G_WORK_ORDERS_AUDIT_PK])
)

CREATE UNIQUE NONCLUSTERED INDEX [G_WORK_ORDERS_AUDIT001] ON [G_WORK_ORDERS_AUDIT] ([WORK_ORDER], [BUSINESS_UNIT], [ROUTE_REV]);