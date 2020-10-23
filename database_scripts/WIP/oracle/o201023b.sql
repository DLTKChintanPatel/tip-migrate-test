/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/23/2020
   versions: 10.0.0.15
      issue: 41730
       desc: Make OP_CONTROL_MANUFACTURING in G_WORK_ORDER_OPERATION_STEPS and G_ROUTE_OPERATION_STEPS match G_OPERATION
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201023b';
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

	  UPDATE G_WORK_ORDER_OPERATION_STEPS SET G_WORK_ORDER_OPERATION_STEPS.OP_CONTROL_MANUFACTURING = (SELECT T1.OP_CONTROL_MANUFACTURING
                                  FROM G_OPERATION T1
                                  WHERE T1.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE
                                  AND T1.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT)
      WHERE EXISTS (SELECT T2.OP_CONTROL_MANUFACTURING
                                  FROM G_OPERATION T2
                                  WHERE T2.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE
                                  AND T2.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT);
	  
      UPDATE G_ROUTE_OPERATION_STEPS SET G_ROUTE_OPERATION_STEPS.OP_CONTROL_MANUFACTURING = (SELECT T1.OP_CONTROL_MANUFACTURING
                                  FROM G_OPERATION T1
                                  WHERE T1.OPERATION_CODE = G_ROUTE_OPERATION_STEPS.OPERATION_CODE
                                  AND T1.BUSINESS_UNIT = G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT)
      WHERE EXISTS (SELECT T2.OP_CONTROL_MANUFACTURING
                                  FROM G_OPERATION T2
                                  WHERE T2.OPERATION_CODE = G_ROUTE_OPERATION_STEPS.OPERATION_CODE
                                  AND T2.BUSINESS_UNIT = G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT);
      
      -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/