/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: TQ-101
       desc: Stage table for Repair order agent
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190626b';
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
			  'create table STG_REPAIR_ORDER (
				REPAIR_ORDER_ID NUMBER(10,0) NOT NULL,
				REPAIR_NUMBER VARCHAR2(30 char) NOT NULL,
				WORK_ORDER VARCHAR2(50 char) NOT NULL,
				PART_NUMBER VARCHAR2(50 char) NOT NULL,
				PART_REVISION VARCHAR2(10 char),
				SERIAL_NUMBER VARCHAR2(40 char),
				PROBLEM_DESCRIPTION VARCHAR2(80 char),
				CUSTOMER_NUMBER VARCHAR2(30 char),
				SERVICE_REQUEST_NUMBER VARCHAR2(64 char),
				REQUEST_TYPE VARCHAR2(90 char),
				DATE_CREATED DATE NOT NULL,
				DATE_CLOSED DATE,
				RESOLVE_BY_DATE DATE,
				PROMISE_DATE DATE,
				QUANTITY NUMBER(14,4),
				UNIT_OF_MEASURE VARCHAR2(3 char),
				QUANTITY_RCVD NUMBER(14,4),
				QUANTITY_SHIPPED NUMBER(14,4),
				QUANTITY_IN_WIP NUMBER(14,4),
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT (''A'') NOT NULL,
				TRANS_TYPE VARCHAR2(1 char) NOT NULL,
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				HOST_LAST_IMPORT_DATE DATE default sysdate not null,
				HOST_MRP_TYPE VARCHAR2(12 char),
				HOST_ORGANIZATION VARCHAR2(10 char),
				HOST_LAST_MODIFIED_DATE DATE
			  )'; 

			  Execute Immediate
			  'alter table STG_REPAIR_ORDER add constraint STG_REPAIR_ORDER_PK primary key (REPAIR_ORDER_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_REPAIR_ORDER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate
			  'CREATE OR REPLACE TRIGGER STG_REPAIR_ORDER_TRG BEFORE INSERT ON STG_REPAIR_ORDER FOR EACH ROW WHEN ((NEW.REPAIR_ORDER_ID IS NULL) OR (NEW.REPAIR_ORDER_ID = 0)) BEGIN :NEW.REPAIR_ORDER_ID := STG_REPAIR_ORDER_SEQ.NEXTVAL; END;';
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