/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for VENDOR_SITES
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
  filename := 'o190609d';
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
		  'CREATE TABLE STG_VENDOR_SITES (
		    VENDOR_SITES_ID NUMBER(10,0)  NOT NULL,
		    V_NUMBER VARCHAR2(30 CHAR) NOT NULL,
		    SITE_CODE VARCHAR2(15 CHAR) NOT NULL,
		    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		    ADD1 VARCHAR2(80 CHAR),
		    ADD2 VARCHAR2(80 CHAR),
		    ADD3 VARCHAR2(80 CHAR),
		    CITY VARCHAR2(30 CHAR),
		    STATE VARCHAR2(2 CHAR),
		    ZIP VARCHAR2(20 CHAR),
		    FAX VARCHAR2(32 CHAR),
		    WWW VARCHAR2(80 CHAR),
		    PROVINCE VARCHAR2(25 CHAR),
		    COUNTY VARCHAR2(25 CHAR),
		    COUNTRY VARCHAR2(30 CHAR),
		    PHONE VARCHAR2(32 CHAR),
		    CONTACT1 VARCHAR2(80 CHAR),
		    CONTACT1_PHONE VARCHAR2(32 CHAR),
		    CONTACT1_EMAIL VARCHAR2(100 CHAR),
		    CONTACT2 VARCHAR2(80 CHAR),
		    CONTACT2_PHONE VARCHAR2(32 CHAR),
		    CONTACT2_EMAIL VARCHAR2(100 CHAR),
		    USE_FOR_REPORTS VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
		    R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
		    ADD4 VARCHAR2(35 CHAR),
		    ADD5 VARCHAR2(35 CHAR),
		    ADD6 VARCHAR2(35 CHAR),
		    V_NAME_2 VARCHAR2(80 CHAR),
		    TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL,
		    ERROR_CODE NUMBER(1,0),
		    ERROR_MSG CLOB
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_VENDOR_SITES ADD CONSTRAINT STG_VENDOR_SITES_PK PRIMARY KEY(VENDOR_SITES_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_VENDOR_SITES_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER STG_VENDOR_SITES_TRG BEFORE INSERT ON STG_VENDOR_SITES FOR EACH ROW WHEN ((NEW.VENDOR_SITES_ID IS NULL) OR (NEW.VENDOR_SITES_ID = 0)) BEGIN :NEW.VENDOR_SITES_ID := STG_VENDOR_SITES_SEQ.NEXTVAL; END;';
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