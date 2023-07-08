/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/08/2023
   versions: 10.0.0.17
    issue: TWJ-11022
       desc: Update field value STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS for bad records generated from interface
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230708a';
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

        BEGIN
        Execute Immediate
            'MERGE INTO G_WORK_ORDER_OPERATION_STEPS
                USING G_WORK_ORDERS
                ON (G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER 
                  AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT)
                WHEN MATCHED THEN UPDATE
                    SET G_WORK_ORDER_OPERATION_STEPS.STEP_QTY = G_WORK_ORDERS.ORDER_QTY
                        WHERE G_WORK_ORDER_OPERATION_STEPS.STEP_QTY is NULL';
        EXCEPTION
              WHEN column_not_exists THEN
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