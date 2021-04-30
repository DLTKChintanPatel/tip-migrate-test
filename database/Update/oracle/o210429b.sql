/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Resolve case where G_OPERATION_HIST record has a REVISION greater
	         than the corresponding G_OPERATION recod.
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

      UPDATE G_OPERATION OP1
      SET OP1.REVISION =
        (SELECT MAX_HIST_TABLE.REVISION + 1
         FROM G_OPERATION OP2
         LEFT JOIN G_OPERATION_HIST OP_HIST
         ON OP2.OPERATION_CODE = OP_HIST.OPERATION_CODE
         AND OP2.BUSINESS_UNIT = OP_HIST.BUSINESS_UNIT
         AND OP2.PLAN_NUMBER = OP_HIST.PLAN_NUMBER
         AND OP2.PLAN_REVISION = OP_HIST.PLAN_REVISION
         AND OP2.REVISION = OP_HIST.REVISION
         INNER JOIN
           (SELECT MAX(REVISION) REVISION, OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION
            FROM G_OPERATION_HIST
            GROUP BY OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION) MAX_HIST_TABLE
         ON OP2.OPERATION_CODE = MAX_HIST_TABLE.OPERATION_CODE
         AND OP2.BUSINESS_UNIT = MAX_HIST_TABLE.BUSINESS_UNIT
         AND OP2.PLAN_NUMBER = MAX_HIST_TABLE.PLAN_NUMBER
         AND OP2.PLAN_REVISION = MAX_HIST_TABLE.PLAN_REVISION
         WHERE OP_HIST.G_OPERATION_HIST_PK IS NULL
         AND OP2.REVISION < MAX_HIST_TABLE.REVISION
         AND OP1.OPERATION_CODE = OP2.OPERATION_CODE
         AND OP1.BUSINESS_UNIT = OP2.BUSINESS_UNIT
         AND OP1.PLAN_NUMBER = OP2.PLAN_NUMBER
         AND OP1.PLAN_REVISION = OP2.PLAN_REVISION
         AND OP1.REVISION = OP2.REVISION
         AND ROWNUM = 1)
      WHERE EXISTS
        (SELECT MAX_HIST_TABLE.REVISION + 1
         FROM G_OPERATION OP2
         LEFT JOIN G_OPERATION_HIST OP_HIST
         ON OP2.OPERATION_CODE = OP_HIST.OPERATION_CODE
         AND OP2.BUSINESS_UNIT = OP_HIST.BUSINESS_UNIT
         AND OP2.PLAN_NUMBER = OP_HIST.PLAN_NUMBER
         AND OP2.PLAN_REVISION = OP_HIST.PLAN_REVISION
         AND OP2.REVISION = OP_HIST.REVISION
         INNER JOIN
           (SELECT MAX(REVISION) REVISION, OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION
            FROM G_OPERATION_HIST
            GROUP BY OPERATION_CODE, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION) MAX_HIST_TABLE
         ON OP2.OPERATION_CODE = MAX_HIST_TABLE.OPERATION_CODE
         AND OP2.BUSINESS_UNIT = MAX_HIST_TABLE.BUSINESS_UNIT
         AND OP2.PLAN_NUMBER = MAX_HIST_TABLE.PLAN_NUMBER
         AND OP2.PLAN_REVISION = MAX_HIST_TABLE.PLAN_REVISION
         WHERE OP_HIST.G_OPERATION_HIST_PK IS NULL
         AND OP2.REVISION < MAX_HIST_TABLE.REVISION
         AND OP1.OPERATION_CODE = OP2.OPERATION_CODE
         AND OP1.BUSINESS_UNIT = OP2.BUSINESS_UNIT
         AND OP1.PLAN_NUMBER = OP2.PLAN_NUMBER
         AND OP1.PLAN_REVISION = OP2.PLAN_REVISION
         AND OP1.REVISION = OP2.REVISION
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