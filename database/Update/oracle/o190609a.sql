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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190609a';
  res := update_begin_step(filename, '7.10.9');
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
	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE STG_ITEM_MASTER (
		    ITEM_MASTER_ID NUMBER(10,0) not null,
		    PART_NUMBER VARCHAR2(50 char) NOT NULL,
		    PART_DESC VARCHAR2(240 char),
		    WAREHOUSE VARCHAR2(8 char),
		    COMM_REF_NUM VARCHAR2(81 char),
		    PART_DESC2 VARCHAR2(240 char),
		    PART_STD_COST NUMBER(15,4),
		    CLASS_CODE VARCHAR2(6 char),
		    INV_CODE VARCHAR2(30 char),
		    PART_BUYER VARCHAR2(12 char),
		    PART_PLANNER VARCHAR2(12 char),
		    PROD_GROUP VARCHAR2(16 char),
		    SHELF_LIFE NUMBER(10,0),
		    PATTERN_NUMBER VARCHAR2(40 char),
		    PART_GROUP VARCHAR2(20 char),
		    FACTORY_CODE VARCHAR2(10 char),
		    PART_REVISION VARCHAR2(10 char),
		    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
		    TRACE_BY_SERIAL_NUMBER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    TRACE_BY_LOT_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    TRACE_BY_DATE_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    TRACE_BY_RECEIVER_NUMBER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    UNIT_OF_MEASURE VARCHAR2(4 char),
		    MODEL_NUMBER VARCHAR2(50 char),
		    ITEM_MAKE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    ITEM_BUY VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    INSP_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    RI_PLANNING_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    DESIGN_AUTHORITY VARCHAR2(10 char),
		    TRACE_BY_HEAT_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    TRACE_BY_TRACE_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    AUTO_GEN_SERIAL_NUMBER VARCHAR2(1 char) DEFAULT ''O'' NOT NULL,
		    STARTING_SERIAL_NUMBER VARCHAR2(40 char),
		    LAST_SERIAL_NUMBER_USED VARCHAR2(40 char),
		    PART_FAMILY VARCHAR2(50 char),
		    PART_CRITICALITY_CODE VARCHAR2(15 char),
		    ITEM_CFE_GFE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PROPRIETARY VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    COUNTRY_CODE VARCHAR2(3 char),
		    TRACE_BY_UID VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    DRAWING_NUMBER VARCHAR2(30 char),
		    TRACE_BY_WORK_ORDER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    CONFIGURATION_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_OPEN_IP VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_OPEN_NC VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_MISSING_CONFIG VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_INCOMP_CONFIG VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_DEVICE_CONFIG VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    PRVNT_WO_CLOSE_ROUTED_QTY VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    ENDING_SERIAL_NUMBER VARCHAR2(40 char),
		    TRACE_BY_SHELF_LIFE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    LIFE_CYCLE_DURATION NUMBER(10,0),
		    TIME_CONTROLLED_ITEM VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    SOFTWARE_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    HAZMAT_CONTROLLED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    MSDS_NUMBER VARCHAR2(10 char),
		    NATIONAL_STOCK_NUMBER VARCHAR2(15 char),
		    ITEM_TYPE VARCHAR2(1 char) DEFAULT ''E'' NOT NULL,
		    SOFTWARE_TYPE VARCHAR2(1 char) DEFAULT ''N'' NOT NULL,
		    LINE_REPLACEABLE_UNIT VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    MSL_LEVEL VARCHAR2(2 char) DEFAULT ''1'' NOT NULL,
		    PRODUCT_SUBGROUP VARCHAR2(10 char),
		    COTS_ITEM VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    EXTERNALLY_MANAGED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
		    TRANS_TYPE VARCHAR2(1 char) NOT NULL,
		    R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
		    ERROR_CODE NUMBER(1,0),
		    ERROR_MSG CLOB,
		    HOST_LAST_IMPORT_DATE DATE default sysdate not null,
		    HOST_LAST_MODIFIED_DATE DATE,
		    HOST_MRP_TYPE VARCHAR2(20 char) default ''TIPQA'' not null,
		    HOST_ORGANIZATION VARCHAR2(10 char)	
		  )'; 

		  Execute Immediate
		  'alter table STG_ITEM_MASTER add constraint STG_ITEM_MASTER_PK primary key (ITEM_MASTER_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_ITEM_MASTER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		  Execute Immediate
		  'create or replace TRIGGER STG_ITEM_MASTER_TRG BEFORE INSERT ON STG_ITEM_MASTER FOR EACH ROW WHEN ((NEW.ITEM_MASTER_ID IS NULL) OR (NEW.ITEM_MASTER_ID = 0)) BEGIN :NEW.ITEM_MASTER_ID := STG_ITEM_MASTER_SEQ.NEXTVAL; END;';
	  	exception
		  	WHEN already_exists THEN
					NULL;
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