/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 10/29/2019
   versions: WEB
      issue: 
       desc: Add missing column
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191029a';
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
    where upper(column_name) = 'PLAN_APPROVAL_STATUS'
      and upper(table_name) = 'G_WORK_ORDER_OPERATION_STEPS';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD PLAN_APPROVAL_STATUS VARCHAR2(8 CHAR)';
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