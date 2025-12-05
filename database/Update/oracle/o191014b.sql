/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/14/2019
    versions: WEB
      issue: 
       desc: Add G_WORK_ORDERS_AUDIT table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o191014b';
  res := update_begin_step(filename, '10.0.0.06');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  Execute Immediate 
	  'CREATE TABLE G_WORK_ORDERS_AUDIT(
		WORK_ORDER varchar2(50 char) NOT NULL,
		PART_NUMBER varchar2(50 char),
		SUBJOB_NUM varchar2(10 char),
		ADDDATE date,
		JOBDATE date,
		PROJECT varchar2(50 char),
		PART_REVISION varchar2(10 char),
		PLANNER varchar2(12 char),
		R_STATUS varchar2(1 char) NOT NULL,
		SCH_COMPLETE_DATE date,
		TEMPLATE_ROUTE_CODE_USED varchar2(32 char),
		TEMPLATE_ROUTE_REV_USED number(10, 0),
		CUSTOMER_ID varchar2(30 char),
		WO_PRIORITY number(10, 0),
		WO_OFFSET number(10, 4),
		SN_PATTERN varchar2(40 char),
		BUSINESS_UNIT varchar2(3 char) NOT NULL,
		PART_STD_COST number(15, 4),
		WORK_ORDER_TYPE varchar2(10 char) NOT NULL,
		CONFIG_EFF_DATE date,
		BOM_CONFIG_ID varchar2(20 char),
		PRODUCT_GROUP varchar2(10 char),
		PRODUCT_SUBGROUP varchar2(10 char),
		FRACAS_IDENTIFIER varchar2(15 char),
		ACTUAL_COST number(15, 4),
		WORK_SUPERVISOR varchar2(8 char),
		MRP_ROUTE_REV varchar2(6 char),
		WO_ROUTING_TEMPLATE varchar2(50 char),
		WO_ROUTING_TEMPLATE_REV number(10, 0),
		WHO_MODIFIED_ROUTING varchar2(8 char),
		DATE_MODIFIED_ROUTING date,
		ROUTE_REV number(10, 0),
		ROUTING_FROM_HOST varchar2(1 char) NOT NULL,
		ACCT_CLASS_CODE varchar2(20 char),
		TOTAL_INCURRED_COST number(15, 4),
		REPAIR_NUMBER varchar2(30 char),
		HOST_MRP_TYPE varchar2(12 char),
		HOST_ORGANIZATION varchar2(10 char),
		HOST_LAST_IMPORT_DATE date,
		WORK_ORDER_NOTE_MTSN number(10, 0) NOT NULL,
		ATTACHMENT_GRP number(10, 0) NOT NULL,
		WORK_ORDER_STATUS varchar2(3 char) NOT NULL,
		ROUTE_TYPE varchar2(1 char) NOT NULL,
		ROUTE_RELEASED varchar2(1 char) NOT NULL,
		TEMPLATE_ROUTE_NUMBER_USED number(10, 0) NOT NULL,
		CONTRACT varchar2(130 char),
		FACTORY_CODE varchar2(10 char),
		TEMPLATE_ROUTING_SEQ_ID_USED number(10, 0),
		G_WORK_ORDERS_PK number(10, 0) NOT NULL,
		WAREHOUSE varchar2(8 char),
		ORDER_QTY float,
		PLAN_NUMBER number(10, 0) DEFAULT 0 NOT NULL,
		PLAN_REVISION number(10, 0) DEFAULT 0 NOT NULL,
		ALTERNATE varchar2(10 char),
		PLAN_APPROVAL_STATUS varchar2(8 char) DEFAULT ''APPROVED'',
		PROJECT_ID number(10, 0),
		TASK_ID number(10, 0),
		PLANNING_GROUP varchar2(30 char),
		COMPLETION_SUBINVENTORY varchar2(10 char),
		PLANNING_APPROVAL_TYPE varchar2(50 char),
		G_WORK_ORDERS_AUDIT_PK number(10, 0) NOT NULL,
		CONSTRAINT G_WORK_ORDERS_AUDIT_PK PRIMARY KEY (G_WORK_ORDERS_AUDIT_PK)
		)';

	  -- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_WORK_ORDERS_AUDIT' AND column_name = 'AUDIT_TRAIL_REVISION';

	    IF v_use_new_names > 0 THEN
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, AUDIT_TRAIL_REVISION)';
	    ELSE
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, ROUTE_REV)';
	    END IF;
	  END;

	  Execute Immediate
	  'CREATE SEQUENCE G_WORK_ORDERS_AUDIT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  BEGIN
		Execute Immediate
		'CREATE OR REPLACE TRIGGER G_WORK_ORDERS_AUDIT_TRG BEFORE INSERT ON G_WORK_ORDERS_AUDIT FOR EACH ROW WHEN ((NEW.G_WORK_ORDERS_AUDIT_PK IS NULL) OR (NEW.G_WORK_ORDERS_AUDIT_PK = 0)) BEGIN :NEW.G_WORK_ORDERS_AUDIT_PK := G_WORK_ORDERS_AUDIT_SEQ.NEXTVAL; END;';
		EXCEPTION
		WHEN editionable_error THEN NULL;
	  END;
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

Exit;