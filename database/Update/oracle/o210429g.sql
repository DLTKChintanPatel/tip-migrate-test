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
  filename := 'o210429g';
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

      UPDATE G_WORK_ORDER_OPERATION_STEPS
      SET G_OPERATION_HIST_PK =
        (SELECT G_OPERATION_HIST.G_OPERATION_HIST_PK
         FROM G_OPERATION_HIST
         WHERE G_OPERATION_HIST.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE
         AND G_OPERATION_HIST.REVISION = G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION
         AND G_OPERATION_HIST.PLAN_NUMBER = G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER
         AND G_OPERATION_HIST.PLAN_REVISION = G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION
         AND G_OPERATION_HIST.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT
         AND ROWNUM = 1)
      WHERE G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK IS NULL
        AND EXISTS
        (SELECT G_OPERATION_HIST.G_OPERATION_HIST_PK
         FROM G_OPERATION_HIST
         WHERE G_OPERATION_HIST.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE
         AND G_OPERATION_HIST.REVISION = G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION
         AND G_OPERATION_HIST.PLAN_NUMBER = G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER
         AND G_OPERATION_HIST.PLAN_REVISION = G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION
         AND G_OPERATION_HIST.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT
         AND ROWNUM = 1);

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