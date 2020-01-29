/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: 7.10.9
      issue: 
       desc: Add new table for Project Staging
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190619a';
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
			  'create table STG_PROJECT (
				PROJECT_ID NUMBER(10,0) NOT NULL,
				PROJECT VARCHAR2(50 char) NOT NULL,
				PROJECT_DESC VARCHAR2(60 char),
				HOST_PROJECT_ID NUMBER(10,0),
				TASK_ID NUMBER(10,0) NOT NULL,
				TASK_NUMBER VARCHAR2(30 char) NOT NULL,
				TASK_NAME VARCHAR2(60 char) NOT NULL,
				CONTRACT VARCHAR2(130 char),
				PRIORITY_RATING VARCHAR2(30 char),
				USE_PROJ_MRB_APPR VARCHAR2(1 char) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				APPLIES_TO_FRACAS VARCHAR2(1 char) NOT NULL,
				CONTRACT_TYPE VARCHAR2(125 char),
				TRANS_TYPE VARCHAR2(1 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT (''A'') NOT NULL,
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				HOST_LAST_IMPORT_DATE DATE default sysdate not null,
				HOST_MRP_TYPE VARCHAR2(12 char),
				HOST_ORGANIZATION VARCHAR2(10 char)
			  )'; 

			  Execute Immediate
			  'alter table STG_PROJECT add constraint STG_PROJECT_PK primary key (PROJECT_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_PROJECT_SEQ START WITH 1 INCREMENT BY 1'; 

			  Execute Immediate
			  'CREATE OR REPLACE TRIGGER STG_PROJECT_TRG BEFORE INSERT ON STG_PROJECT FOR EACH ROW WHEN ((NEW.PROJECT_ID IS NULL) OR (NEW.PROJECT_ID = 0)) BEGIN :NEW.PROJECT_ID := STG_PROJECT_SEQ.NEXTVAL; END; ';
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