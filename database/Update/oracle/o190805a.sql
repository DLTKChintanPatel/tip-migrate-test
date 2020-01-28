/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Change type code name and size
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190805a';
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
		where upper(column_name) = 'TYPE_CODE'
		  and upper(table_name) = 'DM_TYPE_EXT';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE DM_TYPE_EXT DROP COLUMN TYPE_CODE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TYPE_CODE'
		  and upper(table_name) = 'DM_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE DM_TYPE_EXT_HIST DROP COLUMN TYPE_CODE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DM_TYPE_CODE'
		  and upper(table_name) = 'DM_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE DM_TYPE_EXT ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DM_TYPE_CODE'
		  and upper(table_name) = 'DM_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE DM_TYPE_EXT_HIST ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL';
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