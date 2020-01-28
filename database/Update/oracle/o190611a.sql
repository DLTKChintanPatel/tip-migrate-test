/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Jahirul Islam
       date: 11/06/2019
   versions: 7.10.9
      issue: TQ-109
       desc: Add new staging table for CUSTOMER, CUSTOMER_SITES, CUSTOMER_SITE_CONTACTS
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
  filename := 'o190611a';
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
		  'CREATE TABLE STG_CUSTOMER (
		    CUSTOMER_ID number(10,0)  NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL,
		    CUSTOMER_NUMBER varchar2(30 char) NOT NULL,
		    CUSTOMER_NAME varchar2(80 char) NOT NULL,
		    HOST_CUSTOMER_ID varchar2(20 char) NOT NULL,
		    TRANS_TYPE varchar2(1 char) NOT NULL,
		    R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
		    ERROR_CODE number(1,0),
		    ERROR_MSG clob,
		    HOST_LAST_MODIFIED_DATE TIMESTAMP(3),
		    HOST_LAST_IMPORT_DATE DATE default sysdate not null,
		    HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
		    HOST_ORGANIZATION varchar2(10 char)
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_CUSTOMER ADD CONSTRAINT STG_CUSTOMER_PK PRIMARY KEY (CUSTOMER_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_CUSTOMER_SEQ START WITH 1 INCREMENT BY 1'; 

		  Execute Immediate 
		  'CREATE OR REPLACE TRIGGER STG_CUSTOMER_SEQ_TR BEFORE INSERT ON STG_CUSTOMER FOR EACH ROW WHEN ((NEW.CUSTOMER_ID IS NULL) OR (NEW.CUSTOMER_ID = 0)) BEGIN :NEW.CUSTOMER_ID := STG_CUSTOMER_SEQ.NEXTVAL; END;';
	  	exception
		  	WHEN already_exists THEN
					NULL;
	  END;

	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE STG_CUSTOMER_SITES (
		    CUSTOMER_SITES_ID number(10,0)  NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL,
		    CUSTOMER_NUMBER varchar2(30 char) NOT NULL,
		    HOST_ADDRESS_ID varchar2(20 char) NOT NULL,
		    ADDRESS1 varchar2(240 char),
		    ADDRESS2 varchar2(240 char),
		    ADDRESS3 varchar2(240 char),
		    ADDRESS4 varchar2(240 char),
		    CITY varchar2(60 char),
		    STATE varchar2(60 char),
		    COUNTY varchar2(60 char),
		    PROVINCE varchar2(60 char),
		    COUNTRY varchar2(60 char),
		    POSTAL_CODE varchar2(60 char),
		    LOCATION varchar2(20 char),
		    PHONE_NUMBER varchar2(25 char),
		    FAX_NUMBER varchar2(25 char),
		    EMAIL_ADDRESS varchar2(240 char),
		    INSTITUTION varchar2(40 char),
		    TRANS_TYPE varchar2(1 char) NOT NULL,
		    R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
		    USE_FOR_COMPLAINT_REPORT varchar2(1 char) DEFAULT (''F'') NOT NULL,
		    ADDRESS5 varchar2(240 char),
		    ADDRESS6 varchar2(240 char),
		    CUSTOMER_NAME_2 varchar2(80 char),
		    ERROR_CODE number(1,0),
		    ERROR_MSG clob
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_CUSTOMER_SITES ADD CONSTRAINT STG_CUSTOMER_SITES_PK PRIMARY KEY (CUSTOMER_SITES_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_CUSTOMER_SITES_SEQ START WITH 1 INCREMENT BY 1'; 

		  Execute Immediate 
		  'CREATE OR REPLACE TRIGGER STG_CUSTOMER_SITES_SEQ_TR BEFORE INSERT ON STG_CUSTOMER_SITES FOR EACH ROW WHEN ((NEW.CUSTOMER_SITES_ID IS NULL) OR (NEW.CUSTOMER_SITES_ID = 0)) BEGIN :NEW.CUSTOMER_SITES_ID := STG_CUSTOMER_SITES_SEQ.NEXTVAL; END;';
	  	exception
		  	WHEN already_exists THEN
					NULL;
	  END;

	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE STG_CUSTOMER_SITE_CONTACTS (
		    CUSTOMER_SITE_CONTACTS_ID number(10,0)  NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL,
		    CUSTOMER_NUMBER varchar2(30 char) NOT NULL,
		    HOST_ADDRESS_ID varchar2(20 char) NOT NULL,
		    HOST_CONTACT_ID varchar2(20 char) NOT NULL,
		    LAST_NAME varchar2(50 char) NOT NULL,
		    FIRST_NAME varchar2(40 char),
		    PHONE_NUMBER varchar2(25 char),
		    FAX_NUMBER varchar2(25 char),
		    EMAIL_ADDRESS varchar2(240 char),
		    R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
		    TRANS_TYPE varchar2(1 char) NOT NULL,
		    ERROR_CODE number(1,0),
		    ERROR_MSG clob
		  )'; 

		  Execute Immediate
		  'ALTER TABLE STG_CUSTOMER_SITE_CONTACTS ADD CONSTRAINT STG_CUSTOMER_SITE_CONTACTS_PK PRIMARY KEY (CUSTOMER_SITE_CONTACTS_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_CUSTOMER_SITE_CONTACTS_SEQ START WITH 1 INCREMENT BY 1'; 

		  Execute Immediate 
		  'CREATE OR REPLACE TRIGGER STG_CUST_SITE_CONTACTS_SEQ_TR BEFORE INSERT ON STG_CUSTOMER_SITE_CONTACTS FOR EACH ROW WHEN ((NEW.CUSTOMER_SITE_CONTACTS_ID IS NULL) OR (NEW.CUSTOMER_SITE_CONTACTS_ID = 0)) BEGIN :NEW.CUSTOMER_SITE_CONTACTS_ID := STG_CUSTOMER_SITE_CONTACTS_SEQ.NEXTVAL; END;';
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