/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/16/2019
    versions: WEB
      issue: 
       desc: Update G_ROUTE_OPERATION_STEPS001 constraint
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191016f';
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
	  -- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	  DECLARE
	    v_use_new_names NUMBER := 0;
	  BEGIN
	    SELECT COUNT(*) INTO v_use_new_names
	    FROM user_tab_columns
	    WHERE table_name = 'G_ROUTE_OPERATION_STEPS' AND column_name = 'AUDIT_TRAIL_REVISION';

	    Execute Immediate
	    'DROP INDEX G_ROUTE_OPERATION_STEPS001';

	    IF v_use_new_names > 0 THEN
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001
	        ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE,AUDIT_TRAIL_REVISION,ROUTE_NUMBER,STEP_ORDER,STEP_ORDER_SUB,ROUTING_SEQUENCE_ID,HOST_ITEMID,BUSINESS_UNIT,PLAN_NUMBER,PLAN_REVISION)';
	    ELSE
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001
	        ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE,ROUTE_REV,ROUTE_NUMBER,STEP_ORDER,STEP_ORDER_SUB,ROUTING_SEQUENCE_ID,HOST_ITEMID,BUSINESS_UNIT,PLAN_NUMBER,PLAN_REVISION)';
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