/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for location code interface
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190711b';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_LOCATION_CODES';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			  'CREATE TABLE STG_LOCATION_CODES(
				LOCATION_CODES_ID NUMBER(10,0)  NOT NULL,	
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				LOCATION_CODE VARCHAR2(60 CHAR) NOT NULL,
				LOCATION_CODE_DESC VARCHAR2(120 CHAR),
				LOCATION_ID NUMBER(10,0),
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL,
				APPLIES_TO_RI VARCHAR2(1 CHAR) NOT NULL,
				HOST_LAST_MODIFIED_DATE  TIMESTAMP(0),
				HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
				HOST_MRP_TYPE  VARCHAR2(12 CHAR),
				HOST_ORGANIZATION VARCHAR2(10 CHAR),
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB
			  )'; 

			Execute Immediate
		    'ALTER TABLE STG_LOCATION_CODES ADD CONSTRAINT STG_LOCATION_CODES_PK PRIMARY KEY(LOCATION_CODES_ID)';
		  
		    Execute Immediate 
		    'CREATE SEQUENCE STG_LOCATION_CODES_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		    Execute Immediate
		    'CREATE OR REPLACE TRIGGER STG_LOCATION_CODES_TRG BEFORE INSERT ON STG_LOCATION_CODES FOR EACH ROW WHEN ((NEW.LOCATION_CODES_ID IS NULL) OR (NEW.LOCATION_CODES_ID = 0)) BEGIN :NEW.LOCATION_CODES_ID := STG_LOCATION_CODES_SEQ.NEXTVAL; END;';
	  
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