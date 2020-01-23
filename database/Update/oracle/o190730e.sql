/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: 7.10.9
      issue: 
       desc: Add new table for LOGGED IN USERS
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
  filename := 'o190730e';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM G_LOGGED_IN_USERS';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE G_LOGGED_IN_USERS (
			G_LOGGED_IN_USERS_PK number(10,0)  NOT NULL,
			LOGINID varchar2(8 char) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			MACHINE varchar2(50),
			CONNECT_TIME date,
			LAST_ACTIVE date
			)'; 

			Execute Immediate
			'ALTER TABLE G_LOGGED_IN_USERS ADD CONSTRAINT G_LOGGED_IN_USERS_PK PRIMARY KEY (G_LOGGED_IN_USERS_PK)';
		  
			Execute Immediate 
			'CREATE SEQUENCE G_LOGGED_IN_USERS_SEQ START WITH 1 INCREMENT BY 1'; 

			Execute Immediate
			'CREATE OR REPLACE TRIGGER G_LOGGED_IN_USERS_SEQ_TR BEFORE INSERT ON G_LOGGED_IN_USERS FOR EACH ROW WHEN ((NEW.G_LOGGED_IN_USERS_PK IS NULL) OR (NEW.G_LOGGED_IN_USERS_PK = 0)) BEGIN :NEW.G_LOGGED_IN_USERS_PK := G_LOGGED_IN_USERS_SEQ.NEXTVAL; END;';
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