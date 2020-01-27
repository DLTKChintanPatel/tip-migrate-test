/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Tanvi
       date: 06/26/2019
   versions: 7.10.9
      issue: 36610, 36611, 36430
       desc: Increase field size for Operation Remarks and Part Revision. Add Step Order Sub to interface tables.  
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_table_exists number := 0;
BEGIN
  filename := 'o190626a';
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
		where upper(column_name) = 'OPERATION_REMARKS'
		and upper(table_name) = 'INT_WORK_ORDER_OPERATION_STEPS';
	  
		if (v_column_exists > 0) then
			Execute Immediate 'alter table INT_WORK_ORDER_OPERATION_STEPS rename column OPERATION_REMARKS to oldOperation_REMARKS';	  
		end if;
	  
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'INT_WORK_ORDER_OPERATION_STEPS';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'OPERATION_REMARKS'
		and upper(table_name) = 'INT_WORK_ORDER_OPERATION_STEPS';
	  
		if (v_column_exists = 0 AND v_table_exists > 0) then
			Execute Immediate 'alter table INT_WORK_ORDER_OPERATION_STEPS add OPERATION_REMARKS clob';  
		end if;
	  
	    if (v_table_exists > 0) then
			Execute Immediate 'update INT_WORK_ORDER_OPERATION_STEPS set OPERATION_REMARKS = oldOPERATION_REMARKS';
		end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'oldOPERATION_REMARKS'
		and upper(table_name) = 'INT_WORK_ORDER_OPERATION_STEPS';
	  
		if (v_column_exists > 0) then
			Execute Immediate 'alter table INT_WORK_ORDER_OPERATION_STEPS drop column oldOPERATION_REMARKS';	  
		end if;

	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'STEP_ORDER_SUB'
		and upper(table_name) = 'INT_WORK_ORDER_OPERATION_STEPS';
	  
		if (v_column_exists = 0 AND v_table_exists > 0) then
			Execute Immediate 'alter table INT_WORK_ORDER_OPERATION_STEPS add STEP_ORDER_SUB number(10,0)';  
		end if;
		
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'INT_SN_BOM_LOWER';
	  
		if (v_table_exists > 0) then
			Execute Immediate 'alter table INT_SN_BOM_LOWER modify LL_PART_REV varchar2(10 char)';  
		end if;
		
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'INT_SN_BOM_UPPER';
	  
		if (v_table_exists > 0) then
			Execute Immediate 'alter table INT_SN_BOM_UPPER modify UL_PART_REV varchar2(10 char)';
		end if;
		
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'INT_SN_CONFIG';
	  
		if (v_table_exists > 0) then
			Execute Immediate 'alter table INT_SN_CONFIG modify UPPER_REVISION varchar2(10 char)';
			Execute Immediate 'alter table INT_SN_CONFIG modify LOWER_REVISION varchar2(10 char)';
		end if;
	
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'INT_WO_PICK_LIST';
	  
		if (v_table_exists > 0) then
			Execute Immediate 'alter table INT_WO_PICK_LIST modify COMPONENT_REV varchar2(10 char)';
		end if;
		
	  Select count(*) into v_table_exists
		from user_tab_cols
		where upper(table_name) = 'G_WORK_ORDERS_PICK_LIST';
	  
		if (v_table_exists > 0) then
			Execute Immediate 'alter table G_WORK_ORDERS_PICK_LIST modify COMPONENT_REV varchar2(10 char)';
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