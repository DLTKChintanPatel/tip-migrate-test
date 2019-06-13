/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Jahirul Islam
       date: 05/08/2019
   versions: 7.10.9
      issue: 36591
       desc: Add new table for Work Order Staging and add fields to INT_WORK_ORDER
 New Fields: 
*/

CREATE TABLE STG_WORK_ORDER (
    STG_WORK_ORDER_SN numeric(10,0) IDENTITY(1,1) NOT NULL,
	WORK_ORDER nvarchar(50) NOT NULL,
	BUSINESS_UNIT nvarchar(3) NOT NULL,
	PART_NUMBER nvarchar(50),
	ORDER_QTY numeric(14,4),
	PROJECT nvarchar(50),
	JOB_DATE datetime,
	SCH_COMPLETE_DATE datetime,
	PLANNER nvarchar(12),
	PART_REVISION nvarchar(10),
	TRANS_TYPE nvarchar(1) NOT NULL,
	R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	PART_STD_COST numeric(15,4),
	CONFIG_EFF_DATE datetime,
	BOM_CONFIG_ID nvarchar(20),
	PRODUCT_GROUP nvarchar(10),
	PRODUCT_SUBGROUP nvarchar(10),
	FRACAS_IDENTIFIER nvarchar(15),
	ACTUAL_COST numeric(15,4),
	WORK_SUPERVISOR nvarchar(8),
	WORK_ORDER_TYPE nvarchar(10) DEFAULT ('P') NOT NULL,
	ACCT_CLASS_CODE nvarchar(20),
	REPAIR_NUMBER nvarchar(30),
	ERROR_CODE numeric(1,0),
	ERROR_MSG nvarchar(max),
	WORK_ORDER_STATUS nvarchar(3),
	WAREHOUSE nvarchar(8),
	HOST_LAST_IMPORT_DATE datetime,
	TOTAL_INCURRED_COST numeric(15,4),
	HOST_MRP_TYPE nvarchar(20),
	HOST_ORGANIZATION nvarchar(10)
);

alter table int_work_order add host_mrp_type nvarchar(20);
alter table int_work_order add host_organization nvarchar(10);