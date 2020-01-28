/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 06/14/2019
   versions: WEB
      issue: 
       desc: Add the split_from_nc field for the NC Split functionality
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190614a';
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
		where upper(column_name) = 'SPLIT_FROM_NC'
		  and upper(table_name) = 'NONCONFORM';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC VARCHAR2(10 CHAR)';  
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SPLIT_FROM_NC'
		  and upper(table_name) = 'NONCONFORM_HIST';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC VARCHAR2(10 CHAR)';
	  end if;

	  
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