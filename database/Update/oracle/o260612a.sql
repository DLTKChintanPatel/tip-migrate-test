/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/12/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance. Indexes that target the measured
             bottleneck on the callboard "operations / Show Routing Steps" path:
             the latest-approved-step and MinStepSN GROUP BY aggregations over the large
             G_WORK_ORDER_OPERATION_STEPS table, plus the supporting G_WORK_ORDERS join and the
             latest-row SN_TRANS_CURR / SN_TRANS_HIST top-1 lookups. Index names follow each
             table's existing convention and mirror the *.hbm.xml <database-object> entries.
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o260612a';
  res := update_begin_step(filename, '10.20');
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

      -- BOTTLENECK: latest-approved-step lookup (MAX(STEP_SN) per GROUP_ID/BUSINESS_UNIT)
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS7 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, PLAN_APPROVAL_STATUS, GROUP_ID, STEP_SN, WORK_ORDER, AUDIT_TRAIL_REVISION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- BOTTLENECK: MinStepSN lookup (MIN(STEP_SN) per operation step)
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS8 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER, STEP_SN)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- PAGE-THEN-DECORATE: lets the callboard query SEEK only the work orders on the call board
      -- (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER IN (call board WOs)) instead of scanning/aggregating the
      -- whole business unit. This is the index that turns the ~155s callboard base query into ~0.4s.
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS9 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER, R_STATUS, STEP_SN, GROUP_ID)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- PAGE-THEN-DECORATE (witness dashboard): seek the witness-pending ('S') work orders instead of scanning
      -- the whole BU, for the SFE witness call board path.
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS10 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_STATUS, OPERATION_CODE, OPCODE_REVISION, WORK_ORDER)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- Work order join + AUDIT_TRAIL_REVISION comparison used by the latest-step subqueries
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDERS008 ON G_WORK_ORDERS (WORK_ORDER, BUSINESS_UNIT, AUDIT_TRAIL_REVISION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- SNTransCurr: latest row per WORK_ORDER + BUSINESS_UNIT (OUTER APPLY top-1 over SN_TRANS_CURR)
      BEGIN
        Execute Immediate 'CREATE INDEX SN_TRANS_CURR007 ON SN_TRANS_CURR (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, LAST_OPERATION, STEP_ORDER, STEP_ORDER_SUB, NEXT_OPERATION_STEP_ORDER, NEXT_OPERATION_STEP_ORDER_SUB, NEXT_WORK_CENTER, NEXT_OPERATION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- SNTransHist: latest row per WORK_ORDER + BUSINESS_UNIT (OUTER APPLY top-1 over SN_TRANS_HIST)
      BEGIN
        Execute Immediate 'CREATE INDEX SNTRANSHIST012 ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, NEXT_OPERATION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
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
