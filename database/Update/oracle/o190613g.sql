/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 06/13/2019
   versions: 7.10.9
      issue: TipQAWeb background process.
       desc: Add tables for Project/Task.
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
  filename := 'o190613g';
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
	  'Create Table G_PROJECT (
	    G_PROJECT_PK NUMBER(10,0) NOT NULL,
	    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	    PROJECT VARCHAR2(50 char) NOT NULL,
	    CONTRACT VARCHAR2(130 char),
	    PROJECT_ID NUMBER(10,0) NOT NULL,
	    PRIORITY_RATING VARCHAR2(30 char),
	    USE_PROJ_MRB_APPR VARCHAR2(1 char) NOT NULL,
	    APPLIES_TO_FRACAS VARCHAR2(1 char) NOT NULL,
	    PROJECT_DESC VARCHAR2(60 char),
	    CONTRACT_TYPE VARCHAR2(125 char),
	    R_STATUS VARCHAR2(1 char) NOT NULL,
	    HOST_MRP_TYPE VARCHAR2(12 char),
	    HOST_LAST_IMPORT_DATE DATE,
	    HOST_ORGANIZATION VARCHAR2(10 char),
	    WHO_MODIFIED VARCHAR2(8 char),
	    DATE_MODIFIED DATE
	  )'; 

	  Execute Immediate
	  'alter table G_PROJECT add constraint G_PROJECT_PK primary key (G_PROJECT_PK)';
	  
	  Execute Immediate
	  'create unique index G_PROJECT001 on G_PROJECT (BUSINESS_UNIT, PROJECT)';
	  
	  Execute Immediate
	  'create index G_PROJECT002 on G_PROJECT (BUSINESS_UNIT, CONTRACT)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE G_PROJECT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1'; 

	  Execute Immediate 
	  'create or replace TRIGGER G_PROJECT_TRG BEFORE INSERT ON G_PROJECT FOR EACH ROW WHEN ((NEW.G_PROJECT_PK IS NULL) OR (NEW.G_PROJECT_PK = 0)) BEGIN :NEW.G_PROJECT_PK := G_PROJECT_SEQ.NEXTVAL; END;';
	  
	  exception
	  WHEN already_exists THEN
	  NULL; -- suppresses ORA-00955 exception	  	   
			 
END; 
	  
BEGIN
	   
	   Execute Immediate 
	  'Create Table G_PROJECT_TASK (
	    G_PROJECT_TASK_PK NUMBER(10,0) NOT NULL,
	    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	    PROJECT VARCHAR2(50 char) NOT NULL,
	    TASK_ID NUMBER(10,0) NOT NULL,
	    TASK_NUMBER VARCHAR2(30 char) NOT NULL,
	    TASK_NAME VARCHAR2(60 char) NOT NULL,
	    R_STATUS VARCHAR2(1 char) NOT NULL,
	    WHO_MODIFIED VARCHAR2(8 char),
	    DATE_MODIFIED DATE
	  )'; 

	  Execute Immediate
	  'alter table G_PROJECT_TASK add constraint G_PROJECT_TASK_PK primary key (G_PROJECT_TASK_PK)';
	  
	  Execute Immediate
	  'create unique index G_PROJECT_TASK001 on G_PROJECT_TASK (BUSINESS_UNIT, PROJECT, TASK_ID)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE G_PROJECT_TASK_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1'; 

	  Execute Immediate 
	  'create or replace TRIGGER G_PROJECT_TASK_TRG BEFORE INSERT ON G_PROJECT_TASK FOR EACH ROW WHEN ((NEW.G_PROJECT_TASK_PK IS NULL) OR (NEW.G_PROJECT_TASK_PK = 0)) BEGIN :NEW.G_PROJECT_TASK_PK := G_PROJECT_TASK_SEQ.NEXTVAL; END;';
	  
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