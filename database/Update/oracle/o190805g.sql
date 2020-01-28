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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_exists exception;
  pragma exception_init(already_exists, -955);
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
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COLUMN'
		  and upper(table_name) = 'G_LOGGED_IN_USERS';
	  if (v_column_exists = 1) then
		  Execute Immediate 'ALTER TABLE G_LOGGED_IN_USERS DROP COLUMN R_STATUS'; 
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SESSION_ID'
		  and upper(table_name) = 'G_LOGGED_IN_USERS';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE G_LOGGED_IN_USERS ADD SESSION_ID varchar2(100 char) NOT NULL';
	  end if;
	  
	  execute immediate 
		'CREATE UNIQUE INDEX G_LOGGED_IN_USERS_001 ON G_LOGGED_IN_USERS (BUSINESS_UNIT,LOGINID,SESSION_ID)';
		exception
	  WHEN already_exists THEN
		NULL; -- suppresses ORA-00955 exception
	  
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