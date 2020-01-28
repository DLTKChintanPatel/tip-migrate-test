/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create GD_PROJECT_TO_LOGIN table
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
  filename := 'o190509d';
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
		  'create table GD_PROJECT_TO_LOGIN (
		    GD_PROJECT_TO_LOGIN_PK number(10,0) not null,
		    PROJECT varchar2(50 char) not null,
		    LOGINID varchar2(8 char) not null,
		    BUSINESS_UNIT varchar2(3 char) not null,
		    ORIG_BUSINESS_UNIT varchar2(3 char) not null,
		    WHO_MODIFIED varchar2(8 char),
		    DATE_MODIFIED date
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE GD_PROJECT_TO_LOGIN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table GD_PROJECT_TO_LOGIN Add Constraint GD_PROJECT_TO_LOGIN_PK Primary Key (GD_PROJECT_TO_LOGIN_PK)';
		  
		  Execute Immediate
		  'create unique index GD_PROJECT_TO_LOGIN001 on GD_PROJECT_TO_LOGIN (PROJECT, LOGINID, BUSINESS_UNIT)';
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