/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add PROJECT_ID to G_PROJECT_TASK 
 New Fields: PROJECT_ID
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190918c';
  res := update_begin_step(filename, '10.0.0.06');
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
		where upper(column_name) = 'PROJECT_ID'
		  and upper(table_name) = 'G_PROJECT_TASK';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_PROJECT_TASK ADD PROJECT_ID NUMBER(10,0)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE G_PROJECT_TASK SET PROJECT_ID = 0';
	  
	  Execute Immediate
	  'ALTER TABLE G_PROJECT_TASK MODIFY PROJECT_ID NUMBER(10,0)';
	  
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