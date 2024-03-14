/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/12/2021
   versions: 10.0.0.16
      issue: TWJ-4344
       desc: New database fields HOLD_STEP_ORDER and HOLD_STEP_ORDER_SUB in G_WORK_ORDERS and G_WORK_ORDERS_AUDIT table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210412a';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

		  
		  BEGIN
            Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD HOLD_STEP_ORDER numeric(10, 0)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD HOLD_STEP_ORDER_SUB numeric(10, 0)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD HOLD_STEP_ORDER numeric(10, 0)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD HOLD_STEP_ORDER_SUB numeric(10, 0)';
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