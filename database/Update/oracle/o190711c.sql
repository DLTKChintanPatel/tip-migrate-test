/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for po distribution interface
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190711c';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_PO_DISTRIBUTIONS';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			  'CREATE TABLE STG_PO_DISTRIBUTIONS(
				PO_DISTRIBUTIONS_ID number(10,0) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				RECEIVER_NUM VARCHAR2(50 CHAR) NOT NULL,
				PO_DISTRIBUTION_ID number(10,0) NOT NULL,
				PROJECT VARCHAR2(50 CHAR) NOT NULL,
				PROJECT_ID number(10,0),
				TASK_ID number(10,0),
				PO_NUMBER VARCHAR2(20 CHAR),
				PO_LINE number(10,0),
				QUANTITY_ORDERED number(14,4) NOT NULL,
				HOST_LAST_IMPORT_DATE DATE,
				HOST_ORGANIZATION VARCHAR2(10 CHAR),
				R_STATUS VARCHAR2(1 CHAR) NOT NULL,
				TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL
			  )'; 

			Execute Immediate
			'ALTER TABLE STG_PO_DISTRIBUTIONS ADD CONSTRAINT STG_PO_DISTRIBUTIONS_PK PRIMARY KEY(PO_DISTRIBUTIONS_ID)';
			  
			Execute Immediate 
			'CREATE SEQUENCE STG_PO_DISTRIBUTIONS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			Execute Immediate
			'CREATE OR REPLACE TRIGGER STG_PO_DISTRIBUTIONS_TRG BEFORE INSERT ON STG_PO_DISTRIBUTIONS FOR EACH ROW WHEN ((NEW.PO_DISTRIBUTIONS_ID IS NULL) OR (NEW.PO_DISTRIBUTIONS_ID = 0)) BEGIN :NEW.PO_DISTRIBUTIONS_ID := STG_PO_DISTRIBUTIONS_SEQ.NEXTVAL; END;';
	  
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