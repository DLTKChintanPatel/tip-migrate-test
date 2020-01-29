/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for VENDOR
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
  filename := 'o190609e';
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
		  'CREATE TABLE STG_VENDOR (
		    VENDOR_ID NUMBER(10,0)  NOT NULL,
		    V_NUMBER VARCHAR2(30 char) NOT NULL,
		    V_NAME VARCHAR2(80 char) ,
		    PO_YR_TO_DATE_AMT NUMBER(15,4) ,
		    PYMNT_YR_TO_DATE_AMT NUMBER(15,4) ,
		    PREVS_YR_PO_TOTAL_AMT NUMBER(15,4) ,
		    PARENT_V_NUMBER VARCHAR2(30 char) ,
		    SUBTIER_TYPE VARCHAR2(1 char) DEFAULT ''P'' NOT NULL,
		    V_TYPE VARCHAR2(25 char) ,
		    R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
		    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
		    TRANS_TYPE VARCHAR2(1 char) NOT NULL,
		    ERROR_CODE NUMBER(1,0) ,
		    ERROR_MSG CLOB ,
		    HOST_MRP_TYPE VARCHAR2(12 char) ,
		    HOST_ORGANIZATION VARCHAR2(10 char) ,
		    HOST_LAST_IMPORT_DATE DATE DEFAULT sysdate NOT NULL,
		    HOST_LAST_MODIFIED_DATE TIMESTAMP(0)
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_VENDOR ADD CONSTRAINT STG_VENDOR_PK PRIMARY KEY(VENDOR_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_VENDOR_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER STG_VENDOR_TRG BEFORE INSERT ON STG_VENDOR FOR EACH ROW WHEN ((NEW.VENDOR_ID IS NULL) OR (NEW.VENDOR_ID = 0)) BEGIN :NEW.VENDOR_ID := STG_VENDOR_SEQ.NEXTVAL; END;';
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