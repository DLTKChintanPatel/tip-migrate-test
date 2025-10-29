/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/20/2019
   versions: 7.10.9
      issue: 
       desc: Add new tables for Clause Code Staging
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
  filename := 'o190620b';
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
	  Execute Immediate 
	  'CREATE TABLE STG_CLAUSE_CODE (
	    CLAUSE_CODE_ID NUMBER(10,0)  NOT NULL,
	    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	    CLAUSE_CODE VARCHAR2(20 char) NOT NULL,
	    CLAUSE_DESC VARCHAR2(100 char),
	    R_STATUS VARCHAR2(1 char) NOT NULL,
	    TRANS_TYPE VARCHAR2(1 char) NOT NULL,
	    ATTACHMENT_FILE_NAME VARCHAR2(100 char),
	    FILE_ATTACHMENT BLOB,
	    HOST_MRP_TYPE VARCHAR2(12 char),
	    HOST_ORGANIZATION VARCHAR2(10 char),
	    HOST_LAST_IMPORT_DATE DATE DEFAULT sysdate NOT NULL,
	    HOST_LAST_MODIFIED_DATE DATE,
	    ERROR_CODE NUMBER(1,0),
	    ERROR_MSG CLOB
	  )'; 

	  Execute Immediate
	  'ALTER TABLE STG_CLAUSE_CODE ADD CONSTRAINT STG_CLAUSE_CODE_PK PRIMARY KEY(CLAUSE_CODE_ID)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE STG_CLAUSE_CODE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

	  BEGIN
		Execute Immediate
		'CREATE OR REPLACE TRIGGER STG_CLAUSE_CODE_TRG BEFORE INSERT ON STG_CLAUSE_CODE FOR EACH ROW WHEN ((NEW.CLAUSE_CODE_ID IS NULL) OR (NEW.CLAUSE_CODE_ID = 0)) BEGIN :NEW.CLAUSE_CODE_ID := STG_CLAUSE_CODE_SEQ.NEXTVAL; END;';
	  EXCEPTION
		WHEN editionable_error THEN NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 
		'ALTER TABLE G_CLAUSE_CODE ADD HOST_MRP_TYPE VARCHAR2(20 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'ALTER TABLE G_CLAUSE_CODE ADD HOST_ORGANIZATION VARCHAR2(10 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'ALTER TABLE G_CLAUSE_CODE ADD HOST_LAST_IMPORT_DATE DATE';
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