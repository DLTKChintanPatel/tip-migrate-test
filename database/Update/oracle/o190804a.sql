/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/04/2019
   versions: WEB
      issue: 
       desc: Add content memo to G_NOTIFICATION_TEMPLATE 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190804a';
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
		where upper(column_name) = 'CONTENT'
		  and upper(table_name) = 'G_NOTIFICATION_TEMPLATE';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_NOTIFICATION_TEMPLATE ADD CONTENT clob';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTENT_MTSN'
		  and upper(table_name) = 'G_NOTIFICATION_TEMPLATE';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE G_NOTIFICATION_TEMPLATE DROP COLUMN CONTENT_MTSN';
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