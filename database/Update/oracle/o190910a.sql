/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 7.10.11
      issue: TQ-507
       desc: Add plan number and plan revision column in G_OPERATION_HIST as they exist in G_OPERATION
 New Fields: PLAN_NUMBER, PLAN_REVISION	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190910a';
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
		where upper(column_name) = 'PLAN_NUMBER'
		  and upper(table_name) = 'G_OPERATION_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD PLAN_NUMBER NUMBER(10,0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLAN_REVISION'
		  and upper(table_name) = 'G_OPERATION_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE G_OPERATION_HIST ADD PLAN_REVISION NUMBER(10,0)';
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