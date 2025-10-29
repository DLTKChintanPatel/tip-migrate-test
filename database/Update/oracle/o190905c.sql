/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Add Personnel interface staging table
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190905c';
  res := update_begin_step(filename, '7.10.11');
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
	  Execute Immediate 
	  'CREATE TABLE STG_PERSONNEL (
	    STG_PERSONNEL_ID NUMBER(10,0) NOT NULL,
	    TM_AC_RECORD VARCHAR2(1 char) ,
	    R_STATUS VARCHAR2(1 char) DEFAULT (''A'') NOT NULL,
	    TRANS_TYPE VARCHAR2(1 char) NOT NULL,
	    PERSONNEL_ID VARCHAR2(20 char),
	    LOGINID VARCHAR2(8 char),
	    LOGINID_ALIAS VARCHAR2(50 char),
	    FIRSTNAME VARCHAR2(80 char),
	    MIDDLE_INITIAL VARCHAR2(1 char),
	    LASTNAME VARCHAR2(80 char),
	    PHONE VARCHAR2(25 char),
	    PHONE_EXTENSION VARCHAR2(10 char),
	    EMAIL VARCHAR2(100 char),
	    PERSONNEL_TYPE VARCHAR2(20 char),
	    PERSONNEL_CLASS VARCHAR2(20 char),
	    DATE_HIRED DATE,
	    DATE_ASSIGNED DATE,
	    INSP_STAMP_ID VARCHAR2(20 char),
	    WORK_CENTER VARCHAR2(30 char),
	    VALID_DL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    DEV_PLAN_CREATED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    DFLT_BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	    SHOW_STATUS VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_AM_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_CA_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_CH_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_DM_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_NC_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_TM_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_SPR_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_RI_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RECEIVE_GT_EMAIL VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    PART_BUYER VARCHAR2(12 char),
	    PART_PLANNER VARCHAR2(12 char),
	    ERROR_CODE NUMBER(1,0),
	    ERROR_MSG clob,
	    HOST_ORGANIZATION VARCHAR2(10 char),
	    HOST_LAST_MODIFIED_DATE DATE,
	    HOST_LAST_IMPORT_DATE DATE DEFAULT sysdate,
	    HOST_MRP_TYPE VARCHAR2(12 char)  DEFAULT ''TIPQA'' NOT NULL
	  )'; 

	  Execute Immediate
	  'ALTER TABLE STG_PERSONNEL ADD CONSTRAINT STG_PERSONNEL_PK PRIMARY KEY (STG_PERSONNEL_ID)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE STG_PERSONNEL_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

	  BEGIN
		Execute Immediate 
		'CREATE OR REPLACE TRIGGER STG_PERSONNEL_SEQ_TR BEFORE INSERT ON STG_PERSONNEL FOR EACH ROW WHEN ((NEW.STG_PERSONNEL_ID IS NULL) OR (NEW.STG_PERSONNEL_ID = 0)) BEGIN :NEW.STG_PERSONNEL_ID := STG_PERSONNEL_SEQ.NEXTVAL; END;';
	  EXCEPTION
        WHEN editionable_error THEN NULL;
      END;

	  BEGIN
		Execute Immediate 
		'ALTER TABLE TM_PERSONNEL ADD HOST_MRP_TYPE VARCHAR2(12 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'ALTER TABLE TM_PERSONNEL ADD HOST_ORGANIZATION VARCHAR2(10 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'ALTER TABLE TM_PERSONNEL ADD HOST_LAST_IMPORT_DATE DATE DEFAULT sysdate';  
      EXCEPTION
      WHEN column_exists THEN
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