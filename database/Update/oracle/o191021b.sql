/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/21/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION for G_WORK_ORDER_OPERATION_STEPS table
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191021b';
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
		where upper(column_name) = 'PLAN_NUMBER'
		  and upper(table_name) = 'G_WORK_ORDER_OPERATION_STEPS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_WORK_ORDER_OPERATION_STEPS add PLAN_NUMBER number(10,0) default ''0'' not null';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLAN_REVISION'
		  and upper(table_name) = 'G_WORK_ORDER_OPERATION_STEPS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_WORK_ORDER_OPERATION_STEPS add PLAN_REVISION number(10,0) default ''0'' not null';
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