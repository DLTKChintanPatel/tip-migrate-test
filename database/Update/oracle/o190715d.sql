/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: 7.10.10
      issue: 
       desc: Add new tables STG_WORK_ORDER_ROUTE_HEADER and STG_WORK_ORDER_OPERATION_STEPS 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190715d';
  res := update_begin_step(filename, '7.10.10');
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_WORK_ORDER_ROUTE_HEADER';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE STG_WORK_ORDER_ROUTE_HEADER (
			WORK_ORDER_ROUTE_HEADER_ID number(10,0) NOT NULL,
			WORK_ORDER varchar2(50 char) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			MRP_ROUTE_REV varchar2(6 char),
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			HOST_LAST_IMPORT_DATE date default sysdate not null,
			HOST_LAST_MODIFIED_DATE date,
			HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
			HOST_ORGANIZATION varchar2(10 char),
			TEMPLATE_ROUTE_CODE_USED varchar2(32 char),
			TEMPLATE_ROUTE_REV_USED number(10,0),
			TEMPLATE_ROUTE_NUMBER_USED number(10,0) default 1 NOT NULL,
			WORK_ORDER_STATUS varchar2(3 char) default ''REL'' NOT NULL
			)'; 

		   Execute Immediate
		   'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ADD CONSTRAINT STG_WORK_ORDER_ROUTE_HEADER_PK PRIMARY KEY (WORK_ORDER_ROUTE_HEADER_ID)';
		  
		   Execute Immediate 
		   'CREATE SEQUENCE STG_WO_ROUTE_HEADER_SEQ START WITH 1 INCREMENT BY 1'; 

		   Execute Immediate 
		   'CREATE OR REPLACE TRIGGER STG_WO_ROUTE_HEADER_SEQ_TR BEFORE INSERT ON STG_WORK_ORDER_ROUTE_HEADER FOR EACH ROW WHEN ((NEW.WORK_ORDER_ROUTE_HEADER_ID IS NULL) OR (NEW.WORK_ORDER_ROUTE_HEADER_ID = 0)) BEGIN :NEW.WORK_ORDER_ROUTE_HEADER_ID := STG_WO_ROUTE_HEADER_SEQ.NEXTVAL; END;';
	  
	   END;
	   
	  BEGIN
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_WORK_ORDER_OPERATION_STEPS';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
		    'CREATE TABLE STG_WORK_ORDER_OPERATION_STEPS (
			WORK_ORDER_OPERATION_STEPS_ID number(10,0)  NOT NULL,
			WORK_ORDER_ROUTE_HEADER_ID number(10,0) NOT NULL,
			STEP_ORDER number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			STEP_ORDER_DESC varchar2(60 char),
			OPERATION_CODE varchar2(15 char) NOT NULL,
			WORK_CENTER varchar2(30 char),
			OPERATION_STATUS varchar2(10 char),
			DEPT_CODE varchar2(20 char),
			REWORK_TYPE varchar2(1 char),
			PROCESS_CODE varchar2(20 char),
			TOOL_NUM varchar2(32 char),
			PRIORITY_OVERRIDE_TYPE varchar2(1 char),
			SKILL_LEVEL varchar2(10 char),
			LAUNCH_EXTERNAL_TYPE varchar2(1 char) DEFAULT ''N'' NOT NULL,
			OPERATION_REMARKS varchar2(255 char),
			ALT_OPERATION varchar2(1 char) DEFAULT ''N'' NOT NULL,
			OPERATION_DESC varchar2(60 char),
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			OP_CONTROL_INSPECTION varchar2(1 char) DEFAULT ''F'' NOT NULL,
			OP_CONTROL_MANUFACTURING varchar2(1 char) DEFAULT ''F'' NOT NULL,
			OP_CONTROL_OSP varchar2(1 char) DEFAULT ''F'' NOT NULL,
			HOST_LAST_IMPORT_DATE date,
			STEP_ORDER_SUB number(10,0) NULL
		    )'; 

		   Execute Immediate
		   'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ADD CONSTRAINT STG_WO_OPERATION_STEPS_PK PRIMARY KEY (WORK_ORDER_OPERATION_STEPS_ID)';
		  
		   Execute Immediate 
		   'CREATE SEQUENCE STG_WO_OPERATION_STEPS_SEQ START WITH 1 INCREMENT BY 1'; 

		   Execute Immediate 
		   'CREATE OR REPLACE TRIGGER STG_WO_OPERATION_STEPS_SEQ_TR BEFORE INSERT ON STG_WORK_ORDER_OPERATION_STEPS FOR EACH ROW WHEN ((NEW.WORK_ORDER_OPERATION_STEPS_ID IS NULL) OR (NEW.WORK_ORDER_OPERATION_STEPS_ID = 0)) BEGIN :NEW.WORK_ORDER_OPERATION_STEPS_ID := STG_WO_OPERATION_STEPS_SEQ.NEXTVAL; END;';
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