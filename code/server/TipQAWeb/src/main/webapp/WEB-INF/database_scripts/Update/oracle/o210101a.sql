/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/23/2020
   versions: 10.0.0.15
      issue: TWJ-2644
       desc: Adding Alternate group column to G_ROUTE_OPERATION_STEP and G_WORK_ORDER_OPERATION_STEPS table
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210101a';
  res := update_begin_step(filename, '10.0.0.15');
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
		Execute Immediate 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD ALTERNATE_GRP NUMERIC(10,0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	 
	  BEGIN
		Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD ALTERNATE_GRP NUMERIC(10,0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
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