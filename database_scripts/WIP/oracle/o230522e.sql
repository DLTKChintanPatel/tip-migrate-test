/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
       desc: Create table G_WO_OP_STEP_SERIAL_REL, 
            ADD Column STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230522e';
  res := update_begin_step(filename, '10.0.0.17');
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
      
    
    Execute Immediate 'UPDATE
	    G_WORK_ORDER_OPERATION_STEPS
        SET
            STEP_QTY = WO.ORDER_QTY
        FROM
            G_WORK_ORDER_OPERATION_STEPS AS ST
        INNER JOIN G_WORK_ORDERS AS WO ON
            WO.WORK_ORDER = ST.WORK_ORDER
	        AND WO.BUSINESS_UNIT = ST.BUSINESS_UNIT'
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
    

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