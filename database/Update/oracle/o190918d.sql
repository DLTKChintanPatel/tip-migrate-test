/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/18/2019
    versions: WEB
      issue: 
       desc: Add Contract, Priority Rating, and Project to TCM_INVENTORY
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190918d';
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
		where upper(column_name) = 'CONTRACT'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD CONTRACT VARCHAR2(130 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PRIORITY_RATING'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD PRIORITY_RATING VARCHAR2(30 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROJECT'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD PROJECT VARCHAR2(50 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTRACT'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD CONTRACT VARCHAR2(130 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PRIORITY_RATING'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PRIORITY_RATING VARCHAR2(30 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROJECT'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PROJECT VARCHAR2(50 CHAR)';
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