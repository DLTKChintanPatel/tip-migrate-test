/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/09/2020
   versions: 
      issue: TQ-1654
       desc: Add MACHINE_DATA_TEST_NAME column
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200109a';
  
  res := update_begin_step(filename, '10.0.0.09');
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
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE IP_CRITERIA ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE IP_CRITERIA_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE RI_COMM_CRIT ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE RI_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE RI_CRITERIA ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
	  end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		Execute Immediate
        'ALTER TABLE G_UI_ELEMENTS ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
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