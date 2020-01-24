/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 05/29/2019
   versions: 7.10.9
      issue: TipQAWeb background process.
       desc: Add tables for Agent Logs and staging.
 New Fields:

*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190529a';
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
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'HOST_LAST_IMPORT_DATE'
      and upper(table_name) = 'G_COMM_CODE';
    if (v_column_exists = 0) then
      execute immediate 'alter table G_COMM_CODE add HOST_LAST_IMPORT_DATE date';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'HOST_MRP_TYPE'
      and upper(table_name) = 'G_COMM_CODE';
    if (v_column_exists = 0) then
      execute immediate 'alter table G_COMM_CODE add HOST_MRP_TYPE varchar2(20 char)';
    end if;
	  

	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'HOST_ORGANIZATION'
      and upper(table_name) = 'G_COMM_CODE';
    if (v_column_exists = 0) then
      execute immediate 'alter table G_COMM_CODE add HOST_ORGANIZATION varchar2(10 char)';
    end if;
	  
	  
	  BEGIN
	   Execute Immediate 
		  'create table G_AGENT_LOG_HEADER (
		    LOG_ID number(10,0) not null,
		    SERVICE_TYPE varchar2(20 char) not null,
		    PROCESS_TYPE varchar2(20 char) not null,
		    AGENT_TYPE varchar2(20 char) not null,
		    BUSINESS_UNIT varchar2(3 char)
		  )'; 

		  Execute Immediate
		  'alter table G_AGENT_LOG_HEADER add constraint G_AGENT_LOG_HEADER_PK primary key (LOG_ID)';
		  
		  Execute Immediate
		  'CREATE SEQUENCE G_AGENT_LOG_HEADER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		 exception
		  	WHEN already_exists THEN
					NULL;
		END;
	  
	  BEGIN
	   Execute Immediate 
		  'create table G_AGENT_LOG_DETAIL (
		    LOG_ID number(10,0) not null,
		    LOG_DATE date not null,
		    LOG_LEVEL number(1) not null,
		    LOG_TRACE varchar2(255 char) not null
		  )'; 
		  
		  Execute Immediate 
		  'create index G_AGENT_LOG_DETAIL001 on G_AGENT_LOG_DETAIL (LOG_ID, LOG_DATE)';
		  exception
		  	WHEN already_exists THEN
					NULL;
		END;
	  
	  BEGIN
	   Execute Immediate 
		  'create table STG_COMM_CODE (
		    COMM_CODE_ID NUMBER(10,0) not null,
		    BUSINESS_UNIT VARCHAR2(3 char) not null,
		    COMM_REF_NUM VARCHAR2(81 char) not null,
		    COMM_DESC VARCHAR2(120 char),
		    R_STATUS VARCHAR2(1 char) default ''A'' not null,
		    TRANS_TYPE VARCHAR2(1 char) not null,
		    HOST_LAST_MODIFIED_DATE DATE,
		    HOST_LAST_IMPORT_DATE DATE default sysdate not null,
		    HOST_MRP_TYPE VARCHAR2(20 char) default ''TIPQA'' not null,
		    HOST_ORGANIZATION VARCHAR2(10 char),
		    ERROR_CODE NUMBER(1,0),
		    ERROR_MSG CLOB
		  )'; 
	  
		  Execute Immediate 
		  'alter table STG_COMM_CODE add constraint STG_COMM_CODE_PK primary key (COMM_CODE_ID)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE STG_COMM_CODE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate 
		  'create or replace TRIGGER STG_COMM_CODE_TRG BEFORE INSERT ON STG_COMM_CODE FOR EACH ROW WHEN ((NEW.COMM_CODE_ID IS NULL) OR (NEW.COMM_CODE_ID = 0)) BEGIN :NEW.COMM_CODE_ID := STG_COMM_CODE_SEQ.NEXTVAL; END;';	  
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