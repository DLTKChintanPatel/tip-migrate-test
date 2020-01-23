/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Create Staging table for STG_DEPARTMENT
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
  filename := 'o190806a';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_DEPARTMENT';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE STG_DEPARTMENT (
			DEPARTMENT_ID number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			DEPT_CODE varchar2(20 char) NOT NULL,
			DEPT_NUMBER varchar2(20 char) NOT NULL,
			DEPT_NAME varchar2(20 char),
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			HOST_LAST_MODIFIED_DATE date,
			HOST_LAST_IMPORT_DATE date DEFAULT sysdate NOT NULL,
			HOST_MRP_TYPE varchar2(20 char) DEFAULT ''TIPQA'' NOT NULL,
			HOST_ORGANIZATION varchar2(10 char)
			)'; 

			Execute Immediate
			'ALTER TABLE STG_DEPARTMENT ADD CONSTRAINT STG_DEPARTMENT_PK PRIMARY KEY (DEPARTMENT_ID)';
		  
			Execute Immediate 
			'CREATE SEQUENCE STG_DEPARTMENT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			Execute Immediate
			'CREATE OR REPLACE TRIGGER STG_DEPARTMENT_SEQ_TR BEFORE INSERT ON STG_DEPARTMENT FOR EACH ROW WHEN ((NEW.DEPARTMENT_ID IS NULL) OR (NEW.DEPARTMENT_ID = 0)) BEGIN :NEW.DEPARTMENT_ID := STG_DEPARTMENT_SEQ.NEXTVAL; END;';
			  
			Execute Immediate 
			'CREATE UNIQUE INDEX STG_DEPARTMENT001 ON STG_DEPARTMENT (DEPARTMENT_ID, BUSINESS_UNIT)';
			  
			Execute Immediate 
			'CREATE INDEX STG_DEPARTMENT002 ON STG_DEPARTMENT (BUSINESS_UNIT)';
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