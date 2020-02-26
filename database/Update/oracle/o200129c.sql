/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/24/2020
      issue: TQ-1935 
       desc: Add ALTERNATE to the G_ROUTE_CODE table unique index.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200129c';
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

		Execute Immediate		
		'DROP INDEX G_ROUTE_CODE001';
		Execute Immediate		
		'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE)'; 

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
