/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/12/2019
   versions: WEB
      issue: TQ-1163
       desc: alter unique index of G_ROUTE_CODE table
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191012a';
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
	    WHERE table_name = 'G_ROUTE_CODE' AND column_name = 'AUDIT_TRAIL_REVISION';

	    Execute Immediate
	    'DROP INDEX G_ROUTE_CODE001';

	    IF v_use_new_names > 0 THEN
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION)';
	    ELSE
	      Execute Immediate
	      'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION)';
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