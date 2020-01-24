set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191022h';
  res := update_begin_step(filename, '10.0.0.07');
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
		where upper(column_name) = 'LOCATOR_ID'
		  and upper(table_name) = 'STG_WO_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WO_PICK_LIST ADD LOCATOR_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROJECT_ID'
		  and upper(table_name) = 'STG_WO_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WO_PICK_LIST ADD PROJECT_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TASK_ID'
		  and upper(table_name) = 'STG_WO_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WO_PICK_LIST ADD TASK_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_GROUP'
		  and upper(table_name) = 'STG_WO_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WO_PICK_LIST ADD PLANNING_GROUP VARCHAR2(30 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TRANSACTION_ID'
		  and upper(table_name) = 'STG_WO_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_WO_PICK_LIST ADD TRANSACTION_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'LOCATOR_ID'
		  and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD LOCATOR_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROJECT_ID'
		  and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PROJECT_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TASK_ID'
		  and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TASK_ID NUMBER(10,0)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_GROUP'
		  and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PLANNING_GROUP VARCHAR2(30 CHAR)';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TRANSACTION_ID'
		  and upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TRANSACTION_ID NUMBER(10,0)';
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
