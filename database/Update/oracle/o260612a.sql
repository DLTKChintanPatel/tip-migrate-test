/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/12/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance. Covering indexes that let the
             per-work-order aggregation lookups (SerialCounts, OpenNcCounts) and the
             latest-row-per-work-order lookups (SN_TRANS_CURR / SN_TRANS_HIST) be driven by
             index range scans / top-1 seeks instead of full-table GROUP BY / window scans.
             Indexes lead with the correlation keys (WORK_ORDER, BUSINESS_UNIT) used by the
             OUTER APPLY rewrite of the callboard query.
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

      -- SerialCounts: COUNT(DISTINCT SERIALNUM) per WORK_ORDER + BUSINESS_UNIT
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_G_SERIAL_ASSIGN_WO_BU_SN ON G_SERIAL_ASSIGN (WORK_ORDER, BUSINESS_UNIT, SERIALNUM)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- OpenNcCounts: SUM(CASE NC_STATUS ...) per WORK_ORDER + BUSINESS_UNIT
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_NONCONFORM_WO_BU_STATUS ON NONCONFORM (WORK_ORDER, BUSINESS_UNIT, NC_STATUS)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- SNTransCurr: latest row per WORK_ORDER + BUSINESS_UNIT (ORDER BY OPDATETIME DESC).
      -- Trailing columns cover the selected fields (Oracle has no INCLUDE) so the top-1 is index-only.
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_SN_TRANS_CURR_WO_BU_OPDT ON SN_TRANS_CURR (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, LAST_OPERATION, STEP_ORDER, STEP_ORDER_SUB, NEXT_OPERATION_STEP_ORDER, NEXT_OPERATION_STEP_ORDER_SUB, NEXT_WORK_CENTER, NEXT_OPERATION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- SNTransHist: latest row per WORK_ORDER + BUSINESS_UNIT (ORDER BY OPDATETIME DESC).
      -- Trailing NEXT_OPERATION covers the lookup (Oracle equivalent of Monte's INCLUDE suggestion).
      BEGIN
        Execute Immediate 'CREATE INDEX IX_SN_TRANS_HIST_LATEST_OP ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPDATETIME DESC, NEXT_OPERATION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- Operation-step (WO Route / callboard) correlated aggregations -----------------
      -- IpCompletedQty: SUM over IP_RECORD per operation step
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_IP_RECORD_WO_BU_OP_STEP ON IP_RECORD (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- PrevFailedCount: COUNT over SN_TRANS_HIST per operation step (column is OPERATION)
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_SN_TRANS_HIST_WO_BU_OP_STEP ON SN_TRANS_HIST (WORK_ORDER, BUSINESS_UNIT, OPERATION, STEP_ORDER, STEP_ORDER_SUB)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- NonconformCounts / OpenNcCountsStep: aggregates over NONCONFORM per operation step
      BEGIN
        Execute Immediate 'CREATE INDEX IDX_NONCONFORM_WO_BU_OP_STEP ON NONCONFORM (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB)';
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
