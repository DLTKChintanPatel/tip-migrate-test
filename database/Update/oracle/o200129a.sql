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
	  -- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	    v_col_count NUMBER := 0;
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_ROUTE_OPERATION_STEPS' AND column_name = 'ROUTING_REVISION';

	    -- Add MRP_ROUTE_REV only if neither old nor new name exists
	    Select count(*) into v_col_count
	      from user_tab_cols
	      where upper(table_name) = 'G_ROUTE_OPERATION_STEPS'
	        and (upper(column_name) = 'MRP_ROUTE_REV' OR upper(column_name) = 'ROUTING_REVISION');

	    if (v_col_count = 0) then
	      execute immediate 'alter table G_ROUTE_OPERATION_STEPS add MRP_ROUTE_REV varchar2(6 char)';
	    end if;

	    Select count(*) into v_col_count
	      from user_tab_cols
	      where upper(column_name) = 'ALTERNATE'
	        and upper(table_name) = 'G_ROUTE_OPERATION_STEPS';

	    if (v_col_count = 0) then
	      execute immediate 'alter table G_ROUTE_OPERATION_STEPS add ALTERNATE varchar2(10 char)';
	    end if;

	    Execute Immediate
	    'drop index G_ROUTE_OPERATION_STEPS001';

	    IF v_use_new_names > 0 THEN
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION, ALTERNATE)';
	    ELSE
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE)';
	    END IF;
	  END;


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