/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_MANUFACTURING_CHANGE_RECORD table. 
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
  filename := 'o190509j';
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
		  'create table G_MANUFACTURING_CHANGE_RECORD (
		    MANUFACTURING_CHANGE_RECORD_PK number(10,0) not null,
		    PLAN_NUMBER number(10,0) not null,
		    PLAN_REVISION number(10,0) not null,
		    CHANGE_EVENT varchar2(1 char) not null,
		    CHANGED varchar2(1 char) not null,
		    WHO_MODIFIED varchar2(8 char),
		    DATE_MODIFIED date,
		    BUSINESS_UNIT varchar2(3 char) not null,
		    APPROVAL_STATUS varchar2(8 char) 
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE G_MANUFACTURING_CHANGE_REC_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table G_MANUFACTURING_CHANGE_RECORD Add Constraint MANUFACTURING_CHANGE_RECORD_PK Primary Key (MANUFACTURING_CHANGE_RECORD_PK)';
		  
		  Execute Immediate
		  'create unique index G_MANUFACTURING_CHANGE_REC001 on G_MANUFACTURING_CHANGE_RECORD (PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT)';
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