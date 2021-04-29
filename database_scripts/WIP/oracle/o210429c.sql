/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: reset the GOperationHistPk column for G_ROUTE_OPERATION_STEPS and G_WORK_ORDER_OPERATION_STEPS
            Also fixing operation and operation Hist table when revision does not match or zero
*/

set serveroutput on;


DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
--   already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
--   PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210429c';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- Create Hist record for operation records which donot have any hist record for its' latest revision

      INSERT INTO G_OPERATION_HIST
      SELECT OPERATION_TABLE.*
      FROM G_OPERATION OPERATION_TABLE
        LEFT JOIN G_OPERATION_HIST OPERATION_HIST
        ON OPERATION_TABLE.OPERATION_CODE = OPERATION_HIST.OPERATION_CODE
          AND OPERATION_TABLE.BUSINESS_UNIT = OPERATION_HIST.BUSINESS_UNIT
          AND OPERATION_TABLE.PLAN_NUMBER = OPERATION_HIST.PLAN_NUMBER
          AND OPERATION_TABLE.PLAN_REVISION = OPERATION_HIST.PLAN_REVISION
          AND OPERATION_TABLE.REVISION = OPERATION_HIST.REVISION
      WHERE OPERATION_HIST.G_OPERATION_HIST_PK IS NULL;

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