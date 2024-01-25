/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1953
       desc: Add MRP_ROUTE_REV and ALTERNATE to the G_ROUTE_OPERATION_STEPS table and update unique index.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200129a';
  res := update_begin_step(filename, '10.0.0.10');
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
		where upper(column_name) = 'MRP_ROUTE_REV'
		  and upper(table_name) = 'G_ROUTE_OPERATION_STEPS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_ROUTE_OPERATION_STEPS add MRP_ROUTE_REV varchar2(6 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALTERNATE'
		  and upper(table_name) = 'G_ROUTE_OPERATION_STEPS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_ROUTE_OPERATION_STEPS add ALTERNATE varchar2(10 char)';
	  end if;
	  
	  
		Execute Immediate		
		'drop index G_ROUTE_OPERATION_STEPS001';
		Execute Immediate
		'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE)';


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