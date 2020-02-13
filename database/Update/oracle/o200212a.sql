/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
      issue: TQ-2092
       desc: Remove all the route operation steps which have the plan number/ plan revision but the related MFG Plan does not exist
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200212a';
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

		execute immediate 
		'DELETE FROM G_ROUTE_OPERATION_STEPS 
		WHERE G_ROUTE_OPERATION_STEPS.PLAN_NUMBER != 0
		AND G_ROUTE_OPERATION_STEPS.PLAN_REVISION != 0
		AND (SELECT COUNT(1) FROM G_MANUFACTURING_PLAN 
		  WHERE G_ROUTE_OPERATION_STEPS.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER
		  AND G_ROUTE_OPERATION_STEPS.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION
		  AND G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT) = 0';
  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/