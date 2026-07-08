/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: sd
       date: 06/23/2026
   versions: 10.20
      issue: 2676970
       desc: SFE Work Order Inspection Callboard performance - page-then-decorate indexes.
             SEPARATE follow-up file: o260612a already shipped in the C-GA / pilot release and the
             DB updater will not re-run it, so these two indexes (added after that release) must live
             in a new file to reach customers who already installed. These let the inspection /
             action-item and witness dashboard callboards SEEK only the page's work orders instead of
             scanning and aggregating the whole business unit. Definitions mirror the *.hbm.xml
             <database-object> entries.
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
  filename := 'o260623a';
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

      -- PAGE-THEN-DECORATE (inspection + action-item callboard): lets the query SEEK only the work
      -- orders on the call board / with open action items instead of scanning/aggregating the whole BU.
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS9 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER, R_STATUS, STEP_SN, GROUP_ID)';
      EXCEPTION
        WHEN object_exists THEN NULL;
        WHEN index_set_exist THEN NULL;
      END;

      -- PAGE-THEN-DECORATE (witness callboard): seek the witness-required work orders for the approval group.
      BEGIN
        Execute Immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS10 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, OPERATION_STATUS, OPERATION_CODE, OPCODE_REVISION, WORK_ORDER)';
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
