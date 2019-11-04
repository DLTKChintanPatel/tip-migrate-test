/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/02/2019
   versions: WEB
      issue: 
       desc: Add columns in TCM_INVENTORY_HIST table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190903b';
  res := update_begin_step(filename, '7.10.11');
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
		where upper(column_name) = 'PART_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PART_NUMBER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_BUYER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PART_BUYER VARCHAR2(12 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_PLANNER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PART_PLANNER VARCHAR2(12 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ROOM_LIFE_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD ROOM_LIFE_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REQUALIFICATION_LIMIT'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD REQUALIFICATION_LIMIT NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MSL_LEVEL'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD MSL_LEVEL VARCHAR2(2 CHAR) DEFAULT ''1'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MSDS_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD MSDS_NUMBER VARCHAR2(10 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_DAYS_WIP'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_DAYS_WIP NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_WARNING_DAYS'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_WARNING_DAYS NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ROOM_LIFE_WARNING_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD ROOM_LIFE_WARNING_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COOLER_LIFE_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD COOLER_LIFE_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COOLER_LIFE_WARNING_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD COOLER_LIFE_WARNING_MINUTES NUMBER(10)';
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