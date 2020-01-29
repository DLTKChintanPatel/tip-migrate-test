/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for ASL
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
  filename := 'o190609b';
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
		  'CREATE TABLE STG_ASL (
		    ASL_ID NUMBER(10, 0) NOT NULL,
		    SUPPLIER_NUMBER VARCHAR2(30 CHAR),
		    SITE_CODE VARCHAR2(15 CHAR) NOT NULL,
		    PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
		    SUPPLIER_STATUS VARCHAR2(20 CHAR) NOT NULL,
		    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		    TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL,
		    R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
		    ERROR_CODE NUMBER(1, 0),
		    ERROR_MSG CLOB,
		    HOST_LAST_IMPORT_DATE DATE,
		    HOST_LAST_MODIFIED_DATE DATE,
		    HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL,
		    HOST_ORGANIZATION VARCHAR2(10 CHAR)
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_ASL ADD CONSTRAINT STG_ASL_PK PRIMARY KEY(ASL_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_ASL_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER STG_ASL_TRG BEFORE INSERT ON STG_ASL FOR EACH ROW WHEN ((NEW.ASL_ID IS NULL) OR (NEW.ASL_ID = 0)) BEGIN :NEW.ASL_ID := STG_ASL_SEQ.NEXTVAL; END;';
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