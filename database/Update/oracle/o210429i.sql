/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: If ROUTE_OPERATION_STEPS records' G_OPERATION_HIST_PK is NULL the OPCODE_REVISION
	         may be wrong, so correcting the OPCODE_REVISION and populating the G_OPERATION_HIST_PK.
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
  filename := 'o210429i';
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

      -- If still Route/work order Operation steps' histPk is null then either the operation does not exist in the database (no fix required)
      -- or the OPCODE_REVISION might be wrong, so fixing the OPCODE_REVISION and populating operationHistPk

      UPDATE G_ROUTE_OPERATION_STEPS SA
      SET SA.OPCODE_REVISION =
        (SELECT OP_HIST.REVISION
         FROM G_OPERATION OP
         INNER JOIN G_OPERATION_HIST OP_HIST
         ON OP.OPERATION_CODE = OP_HIST.OPERATION_CODE
         AND OP.BUSINESS_UNIT = OP_HIST.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = OP_HIST.PLAN_NUMBER
         AND OP.PLAN_REVISION = OP_HIST.PLAN_REVISION
         WHERE OP.OPERATION_CODE = SA.OPERATION_CODE
         AND OP.BUSINESS_UNIT = SA.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = SA.PLAN_NUMBER
         AND OP.PLAN_REVISION = SA.PLAN_REVISION
         AND ROWNUM = 1),
        SA.G_OPERATION_HIST_PK =
        (SELECT OP_HIST.G_OPERATION_HIST_PK
         FROM G_OPERATION OP
         INNER JOIN G_OPERATION_HIST OP_HIST
         ON OP.OPERATION_CODE = OP_HIST.OPERATION_CODE
         AND OP.BUSINESS_UNIT = OP_HIST.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = OP_HIST.PLAN_NUMBER
         AND OP.PLAN_REVISION = OP_HIST.PLAN_REVISION
         WHERE OP.OPERATION_CODE = SA.OPERATION_CODE
         AND OP.BUSINESS_UNIT = SA.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = SA.PLAN_NUMBER
         AND OP.PLAN_REVISION = SA.PLAN_REVISION
         AND ROWNUM = 1)
      WHERE EXISTS
        (SELECT OP_HIST.G_OPERATION_HIST_PK
         FROM G_OPERATION OP
         INNER JOIN G_OPERATION_HIST OP_HIST
         ON OP.OPERATION_CODE = OP_HIST.OPERATION_CODE
         AND OP.BUSINESS_UNIT = OP_HIST.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = OP_HIST.PLAN_NUMBER
         AND OP.PLAN_REVISION = OP_HIST.PLAN_REVISION
         WHERE OP.OPERATION_CODE = SA.OPERATION_CODE
         AND OP.BUSINESS_UNIT = SA.BUSINESS_UNIT
         AND OP.PLAN_NUMBER = SA.PLAN_NUMBER
         AND OP.PLAN_REVISION = SA.PLAN_REVISION
         AND ROWNUM = 1)
      AND SA.G_OPERATION_HIST_PK IS NULL;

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