/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Remove R_STATUS and add SESSION_ID to G_LOGGED_IN_USERS
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190805g';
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
		  Execute Immediate 'ALTER TABLE G_LOGGED_IN_USERS DROP COLUMN R_STATUS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_LOGGED_IN_USERS ADD SESSION_ID varchar2(100 char) NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	 
	  Execute Immediate
	  'CREATE UNIQUE INDEX G_LOGGED_IN_USERS_001 ON G_LOGGED_IN_USERS (BUSINESS_UNIT,LOGINID,SESSION_ID)';
	  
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
