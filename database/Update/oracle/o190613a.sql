/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/06/2019
   versions: 7.10.9
      issue: TQ-96
       desc: Add new staging table for WORK_ORDER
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
  filename := 'o190613a';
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
		  'CREATE TABLE STG_WORK_ORDER (
			WORK_ORDER_ID number(10,0)  NOT NULL,
			WORK_ORDER varchar2(50 char) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			PART_NUMBER varchar2(50 char),
			ORDER_QTY number(14,4),
			PROJECT varchar2(50 char),
			JOB_DATE DATE,
			SCH_COMPLETE_DATE DATE,
			PLANNER varchar2(12 char),
			PART_REVISION varchar2(10 char),
			TRANS_TYPE varchar2(1 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
			PART_STD_COST number(15,4),
			CONFIG_EFF_DATE DATE,
			BOM_CONFIG_ID varchar2(20 char),
			PRODUCT_GROUP varchar2(10 char),
			PRODUCT_SUBGROUP varchar2(10 char),
			FRACAS_IDENTIFIER varchar2(15 char),
			ACTUAL_COST number(15,4),
			WORK_SUPERVISOR varchar2(8 char),
			WORK_ORDER_TYPE varchar2(10 char) DEFAULT (''P'') NOT NULL,
			ACCT_CLASS_CODE varchar2(20 char),
			REPAIR_NUMBER varchar2(30 char),
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			WORK_ORDER_STATUS varchar2(3 char),
			WAREHOUSE varchar2(8 char),
			TOTAL_INCURRED_COST number(15,4),
			HOST_LAST_MODIFIED_DATE DATE,
			HOST_LAST_IMPORT_DATE DATE default sysdate not null,
			HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
			HOST_ORGANIZATION varchar2(10 char)
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_WORK_ORDER ADD CONSTRAINT STG_WORK_ORDER_PK PRIMARY KEY (WORK_ORDER_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_WORK_ORDER_SEQ START WITH 1 INCREMENT BY 1'; 

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER STG_WORK_ORDER_SEQ_TR BEFORE INSERT ON STG_WORK_ORDER FOR EACH ROW WHEN ((NEW.WORK_ORDER_ID IS NULL) OR (NEW.WORK_ORDER_ID = 0)) BEGIN :NEW.WORK_ORDER_ID := STG_WORK_ORDER_SEQ.NEXTVAL; END;';	  
		  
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