/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/20/2019
   versions: 7.10.9
      issue: 
       desc: Add new tables for Route Code and Operation Staging
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190620a';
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
			  'CREATE TABLE STG_ROUTE_CODE (
				ROUTE_CODE_ID number(10,0)  NOT NULL,
				ROUTE_CODE varchar2(32 char) NOT NULL,
				OPERATION_CODE varchar2(15 char) NOT NULL,
				BUSINESS_UNIT varchar2(3 char) NOT NULL,
				R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
				TRANS_TYPE varchar2(1 char) NOT NULL,
				WORK_ORDER varchar2(50 char),
				MRP_ROUTE_REV varchar2(6 char),
				ROUTE_DESC varchar2(60 char),
				SUPERSEDE_PREV varchar2(1 char) DEFAULT (''F'') NOT NULL,
				STEP_ORDER number(10,0) NOT NULL,
				OPERATION_DESC varchar2(60 char),
				OPERATION_REMARKS varchar2(255 char),
				WORK_CENTER varchar2(30 char),
				OPERATION_STATUS varchar2(10 char),
				DEPT_CODE varchar2(20 char),
				REWORK_TYPE varchar2(1 char),
				PROCESS_CODE varchar2(20 char),
				TOOL_NUM varchar2(32 char),
				PRIORITY_OVERRIDE_TYPE varchar2(1 char),
				SKILL_LEVEL varchar2(10 char),
				LAUNCH_EXTERNAL_TYPE varchar2(1 char) DEFAULT (''N'') NOT NULL,
				WHO_MODIFIED varchar2(8 char),
				DATE_MODIFIED DATE,
				STEP_ORDER_DESC varchar2(60 char),
				ALT_OPERATION varchar2(1 char) DEFAULT (''F'') NOT NULL,
				ERROR_CODE number(1, 0),
				ERROR_MSG clob,
				OP_CONTROL_INSPECTION varchar2(1 char),
				OP_CONTROL_MANUFACTURING varchar2(1 char),
				OP_CONTROL_OSP varchar2(1 char),
				HOST_LAST_MODIFIED_DATE DATE,
				HOST_LAST_IMPORT_DATE DATE default sysdate not null,
				HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
				HOST_ORGANIZATION varchar2(10 char), 
				TYPE_RECORD varchar2(10 char),
				ROUTE_RELEASED varchar2(1 char) default ''F'' NOT NULL,
				ROUTE_TYPE varchar2(1 char) default ''S'' NOT NULL,
				ROUTING_SEQUENCE_ID number(10, 0) default (1) NOT NULL,
				ALTERNATE varchar2(10 char)
			  )'; 

			  Execute Immediate
			  'ALTER TABLE STG_ROUTE_CODE ADD CONSTRAINT STG_ROUTE_CODE_PK PRIMARY KEY (ROUTE_CODE_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_ROUTE_CODE_SEQ START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate 
			  'CREATE OR REPLACE TRIGGER STG_ROUTE_CODE_SEQ_TR BEFORE INSERT ON STG_ROUTE_CODE FOR EACH ROW WHEN ((NEW.ROUTE_CODE_ID IS NULL) OR (NEW.ROUTE_CODE_ID = 0)) BEGIN :NEW.ROUTE_CODE_ID := STG_ROUTE_CODE_SEQ.NEXTVAL; END;';
			  exception
				WHEN already_exists THEN
					NULL; -- suppresses ORA-00955 exception
	  END;

	BEGIN
			 Execute Immediate 
			  'CREATE TABLE STG_OPERATION (
				OPERATION_ID number(10,0)  NOT NULL,
				BUSINESS_UNIT varchar2(3 char) NOT NULL,
				TRANS_TYPE varchar2(1 char) NOT NULL,
				R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
				LAST_UPDATE_DATE DATE,
				ORGANIZATION_ID number(10, 0) NOT NULL,
				OPERATION_CODE varchar2(4 char) NOT NULL,
				OPERATION_DESC varchar2(240 char),
				DEPARTMENT_CODE varchar2(10 char) NOT NULL,
				DEPARTMENT_ID number(10, 0) NOT NULL,
				STANDARD_OPERATION_ID number(10, 0) NOT NULL,
				ERROR_CODE number(1,0),
				ERROR_MSG clob
			  )'; 

			  Execute Immediate
			  'ALTER TABLE STG_OPERATION ADD CONSTRAINT STG_OPERATION_PK PRIMARY KEY (OPERATION_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_OPERATION_SEQ START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate 
			  'CREATE OR REPLACE TRIGGER STG_OPERATION_SEQ_TR BEFORE INSERT ON STG_OPERATION FOR EACH ROW WHEN ((NEW.OPERATION_ID IS NULL) or (NEW.OPERATION_ID = 0)) BEGIN :NEW.OPERATION_ID := STG_OPERATION_SEQ.NEXTVAL; END;';
			  
			  exception
				WHEN already_exists THEN
					NULL; -- suppresses ORA-00955 exception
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