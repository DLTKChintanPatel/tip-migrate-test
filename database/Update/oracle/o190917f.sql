/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/15/2019
   versions: 
      issue: TQ-680
       desc: Add PROJECT_ID, TASK_ID, PLANNING_GROUP column in STG_WORK_ORDER and G_WORK_ORDERS
 New Fields: PROJECT_ID, TASK_ID, PLANNING_GROUP
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190917f';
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
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WORK_ORDER ADD PROJECT_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TASK_ID'
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WORK_ORDER ADD TASK_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_GROUP'
		  and upper(table_name) = 'STG_WORK_ORDER';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WORK_ORDER ADD PLANNING_GROUP VARCHAR2(30 char)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROJECT_ID'
		  and upper(table_name) = 'G_WORK_ORDERS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS ADD PROJECT_ID NUMBER(10,0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TASK_ID'
		  and upper(table_name) = 'G_WORK_ORDERS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS ADD TASK_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_GROUP'
		  and upper(table_name) = 'G_WORK_ORDERS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS ADD PLANNING_GROUP VARCHAR2(30 char)';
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