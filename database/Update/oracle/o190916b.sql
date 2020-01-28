/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/16/2019
    versions: WEB
      issue: 
       desc: Bring over TCM_INVENTORY db changes from GD OTS so we can add on from here.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_sql LONG;
  index_not_exists exception;
  pragma exception_init(index_not_exists, -01418);
BEGIN
  filename := 'o190916b';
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
		where upper(column_name) = 'WORK_ORDER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD WORK_ORDER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD DATE_CONTAINER_OPENED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD CONTAINER_OPENED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_WIP_EXPIRATION_DATE'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_WIP_EXPIRATION_DATE DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD PART_NUMBER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_BUYER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD PART_BUYER VARCHAR2(12 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_PLANNER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD PART_PLANNER VARCHAR2(12 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ROOM_LIFE_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD ROOM_LIFE_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REQUALIFICATION_LIMIT'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD REQUALIFICATION_LIMIT NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MSL_LEVEL'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD MSL_LEVEL VARCHAR2(2 CHAR) DEFAULT ''1'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MSDS_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD MSDS_NUMBER VARCHAR2(10 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_DAYS_WIP'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_DAYS_WIP NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_WARNING_DAYS'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_WARNING_DAYS NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ROOM_LIFE_WARNING_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD ROOM_LIFE_WARNING_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COOLER_LIFE_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD COOLER_LIFE_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COOLER_LIFE_WARNING_MINUTES'
		  and upper(table_name) = 'TCM_INVENTORY';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY ADD COOLER_LIFE_WARNING_MINUTES NUMBER(10)';
	  end if;
	  
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WORK_ORDER'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD WORK_ORDER VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD DATE_CONTAINER_OPENED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONTAINER_OPENED'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD CONTAINER_OPENED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SHELF_LIFE_WIP_EXPIRATION_DATE'
		  and upper(table_name) = 'TCM_INVENTORY_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_WIP_EXPIRATION_DATE DATE';
	  end if;
	  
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
	  
	BEGIN
		v_sql := 'DROP INDEX TCM_INVENTORY0001';
		execute immediate v_sql;
	exception
		WHEN index_not_exists THEN
    		NULL;
	END;
	
	  execute immediate
	  'ALTER TABLE TCM_INVENTORY MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
	  execute immediate
	  'CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER,BUSINESS_UNIT)';
	  
	  execute immediate
	  'ALTER TABLE TCM_INVENTORY_HIST MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
	  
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