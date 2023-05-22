/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
       desc: Update field value STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS for previous records
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230522f';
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
      
    
    Execute Immediate 'UPDATE (SELECT ST.STEP_QTY AS STEP_QTY, WO.ORDER_QTY AS ORDER_QTY
						FROM G_WORK_ORDER_OPERATION_STEPS ST INNER JOIN
						G_WORK_ORDERS WO ON WO.WORK_ORDER = ST.WORK_ORDER
						AND WO.BUSINESS_UNIT = ST.BUSINESS_UNIT) T
						SET T.STEP_QTY = T.ORDER_QTY';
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