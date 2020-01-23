/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: 
       desc: Create staging table for STG_WORK_CENTER
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190807a';
  res := update_begin_step(filename, '7.10.10');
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_WORK_CENTER';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE STG_WORK_CENTER (
			WORK_CENTER_ID number(10,0) NOT NULL,
			WORK_CENTER varchar2(30 char) NOT NULL,
			WC_DESC varchar2(40 char),
			R_STATUS varchar2(1 char) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			HOST_ORGANIZATION varchar2(10 char),
			HOST_LAST_MODIFIED_DATE date,
			HOST_LAST_IMPORT_DATE date DEFAULT sysdate,
			HOST_MRP_TYPE varchar2(20 char) DEFAULT ''TIPQA'' NOT NULL
			)'; 

		Execute Immediate
		'ALTER TABLE STG_WORK_CENTER ADD CONSTRAINT STG_WORK_CENTER_PK PRIMARY KEY (WORK_CENTER_ID)';
	  
		Execute Immediate 
		'CREATE SEQUENCE STG_WORK_CENTER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		Execute Immediate
		'CREATE OR REPLACE TRIGGER STG_WORK_CENTER_SEQ_TR BEFORE INSERT ON STG_WORK_CENTER FOR EACH ROW WHEN ((NEW.WORK_CENTER_ID IS NULL) OR (NEW.WORK_CENTER_ID = 0)) BEGIN :NEW.WORK_CENTER_ID := STG_WORK_CENTER_SEQ.NEXTVAL; END;';
	  
		Execute Immediate 
		'CREATE UNIQUE INDEX STG_WORK_CENTER001 ON STG_WORK_CENTER (WORK_CENTER, BUSINESS_UNIT)';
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