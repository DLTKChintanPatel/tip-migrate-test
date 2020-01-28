/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/14/2019
   versions: WEB
      issue: 
       desc: Create MSG_JOB and SERVICE_REG tables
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
  filename := 'o190514a';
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
		  'CREATE TABLE MSG_JOB (
		    JID VARCHAR2(50 char) NOT NULL,
		    NID VARCHAR2(50 char) NOT NULL,
		    TOPIC VARCHAR2(50 char) NOT NULL,
		    MSG VARCHAR2(1000 char) NOT NULL,
		    CREATED DATE NOT NULL
		  )'; 

		  Execute Immediate
		  'Alter Table MSG_JOB Add Constraint MSG_JOB_PK Primary Key (JID)';
		  
		  Execute Immediate 
		  'CREATE TABLE SERVICE_REG (
		    ID VARCHAR2(50 char) NOT NULL,
		    CREATED DATE NOT NULL,
		    UPDATED DATE NOT NULL
		  )'; 

		  Execute Immediate
		  'Alter Table SERVICE_REG Add Constraint SERVICE_REG_PK Primary Key (ID)';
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