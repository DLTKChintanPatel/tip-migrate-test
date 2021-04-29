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
  filename := 'o210429b';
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

      -- Case (No such data in our database though): In operation table there exists a corrupted operationHist Record which has revision greated than the real operatin record,
      -- as a result updating current record will one day throw constraint violation.

      UPDATE OPERATION_TABLE
      SET OPERATION_TABLE.REVISION = MAX_HIST_TABLE.REVISION + 1
      FROM G_OPERATION OPERATION_TABLE
        LEFT JOIN G_OPERATION_HIST OPERATION_HIST
        ON OPERATION_TABLE.OPERATION_CODE = OPERATION_HIST.OPERATION_CODE
          AND OPERATION_TABLE.BUSINESS_UNIT = OPERATION_HIST.BUSINESS_UNIT
          AND OPERATION_TABLE.PLAN_NUMBER = OPERATION_HIST.PLAN_NUMBER
          AND OPERATION_TABLE.PLAN_REVISION = OPERATION_HIST.PLAN_REVISION
          AND OPERATION_TABLE.REVISION = OPERATION_HIST.REVISION
        INNER JOIN (
          SELECT MAX(REVISION) REVISION, OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION
          FROM G_OPERATION_HIST
          GROUP BY OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION
        ) MAX_HIST_TABLE
        ON OPERATION_TABLE.OPERATION_CODE = MAX_HIST_TABLE.OPERATION_CODE
          AND OPERATION_TABLE.BUSINESS_UNIT = MAX_HIST_TABLE.BUSINESS_UNIT
          AND OPERATION_TABLE.PLAN_NUMBER = MAX_HIST_TABLE.PLAN_NUMBER
          AND OPERATION_TABLE.PLAN_REVISION = MAX_HIST_TABLE.PLAN_REVISION
      WHERE OPERATION_HIST.G_OPERATION_HIST_PK IS NULL
        AND OPERATION_TABLE.REVISION < MAX_HIST_TABLE.REVISION;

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