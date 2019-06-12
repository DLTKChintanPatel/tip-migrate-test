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
    STG_WORK_ORDER_SN number(10, 0)  NOT NULL,
	WORK_ORDER varchar2(50 char) NOT NULL,
	BUSINESS_UNIT varchar2(3 char) NOT NULL,
	PART_NUMBER varchar2(50 char),
	ORDER_QTY number(14,4),
	PROJECT varchar2(50 char),
	JOB_DATE timestamp(3),
	SCH_COMPLETE_DATE timestamp(3),
	PLANNER varchar2(12 char),
	PART_REVISION varchar2(10 char),
	TRANS_TYPE varchar2(1 char) NOT NULL,
	R_STATUS varchar2(1 char) DEFAULT ('A') NOT NULL,
	PART_STD_COST number(15,4),
	CONFIG_EFF_DATE timestamp(3),
	BOM_CONFIG_ID varchar2(20 char),
	PRODUCT_GROUP varchar2(10 char),
	PRODUCT_SUBGROUP varchar2(10 char),
	FRACAS_IDENTIFIER varchar2(15 char),
	ACTUAL_COST number(15,4),
	WORK_SUPERVISOR varchar2(8 char),
	WORK_ORDER_TYPE varchar2(10 char) DEFAULT ('P') NOT NULL,
	ACCT_CLASS_CODE varchar2(20 char),
	REPAIR_NUMBER varchar2(30 char),
	ERROR_CODE number(1,0),
	ERROR_MSG CLOB,
	WORK_ORDER_STATUS varchar2(3 char),
	WAREHOUSE varchar2(8 char),
	HOST_LAST_IMPORT_DATE timestamp(3),
	TOTAL_INCURRED_COST number(15,4),
	HOST_MRP_TYPE varchar2(20 char),
	HOST_ORGANIZATION varchar2(10 char)
);

CREATE SEQUENCE STG_WORK_ORDER_SEQ START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER STG_WORK_ORDER_SEQ_TRG
	BEFORE INSERT ON STG_WORK_ORDER 
		FOR EACH ROW
		WHEN ((NEW.STG_WORK_ORDER_SN IS NULL) OR (NEW.STG_WORK_ORDER_SN = 0))
			BEGIN
				:NEW.STG_WORK_ORDER_SN := STG_WORK_ORDER_SEQ.NEXTVAL;
			END;

alter table INT_WORK_ORDER add HOST_MRP_TYPE varchar2(20 char);
alter table INT_WORK_ORDER add HOST_ORGANIZATION varchar2(10 char);

