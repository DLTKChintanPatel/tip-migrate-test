/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1953
       desc: Add MRP_ROUTE_REV and ALTERNATE to the G_ROUTE_OPERATION_STEPS table and update unique index.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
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
		BEGIN
		  Execute Immediate		
		  'alter table G_ROUTE_OPERATION_STEPS add MRP_ROUTE_REV varchar2(6 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate		
		  'alter table G_ROUTE_OPERATION_STEPS add ALTERNATE varchar2(10 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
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
