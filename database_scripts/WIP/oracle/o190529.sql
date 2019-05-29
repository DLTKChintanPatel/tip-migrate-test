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


create table G_AGENT_LOG_HEADER (
  LOG_ID number(10,0) not null,
  SERVICE_TYPE varchar2(20 char) not null,
  PROCESS_TYPE varchar2(20 char) not null,
  AGENT_TYPE varchar2(20 char) not null,
  BUSINESS_UNIT varchar2(3 char)
);
alter table G_AGENT_LOG_HEADER add constraint G_AGENT_LOG_HEADER_PK primary key (LOG_ID);

--PL/SQL Start
BEGIN 
  execute immediate('CREATE SEQUENCE G_AGENT_LOG_HEADER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20');
END;
--PL/SQL Finish

create table G_AGENT_LOG_DETAIL (
  LOG_ID number(10,0) not null,
  LOG_DATE date not null,
  LOG_LEVEL number(1) not null,
  LOG_TRACE varchar2(255 char) not null
);
create index G_AGENT_LOG_DETAIL001 on G_AGENT_LOG_DETAIL (LOG_ID, LOG_DATE);

create table STG_COMM_CODE (
  COMM_CODE_ID NUMBER(10,0) not null,
  BUSINESS_UNIT VARCHAR2(3 char) not null,
  COMM_REF_NUM VARCHAR2(81 char) not null,
  COMM_DESC VARCHAR2(120 char),
  R_STATUS VARCHAR2(1 char) default 'A' not null,
  TRANS_TYPE VARCHAR2(1 char) not null,
  HOST_LAST_MODIFIED_DATE DATE,
  HOST_LAST_IMPORT_DATE DATE default sysdate not null,
  HOST_MRP_TYPE VARCHAR2(20 char) default 'TIPQA' not null,
  HOST_ORGANIZATION VARCHAR2(10 char),
  ERROR_CODE NUMBER(1,0),
  ERROR_MSG CLOB
);
alter table STG_COMM_CODE add constraint STG_COMM_CODE_PK primary key (COMM_CODE_ID);


--PL/SQL Start
BEGIN 
  execute immediate('CREATE SEQUENCE STG_COMM_CODE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20');
END;

create or replace TRIGGER STG_COMM_CODE_TRG
  BEFORE INSERT ON STG_COMM_CODE
	FOR EACH ROW 
	WHEN ((NEW.COMM_CODE_ID IS NULL) OR (NEW.COMM_CODE_ID = 0))
		BEGIN 
			:NEW.COMM_CODE_ID := STG_COMM_CODE_SEQ.NEXTVAL;
		END;
--PL/SQL Finish

alter table G_COMM_CODE add HOST_LAST_IMPORT_DATE date;
alter table G_COMM_CODE add HOST_MRP_TYPE varchar2(20 char);
alter table G_COMM_CODE add HOST_ORGANIZATION varchar2(10 char);
