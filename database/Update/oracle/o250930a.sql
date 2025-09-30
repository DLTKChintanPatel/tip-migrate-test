/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 09/30/2025
   versions: 10.19.7
      issue: TFS-2492434
       desc: Fix duplicate G_WORK_ORDER_OPERATION_STEPS with same STEP_ORDER/STEP_ORDER_SUB but different GROUP_ID
*/


DECLARE
  filename VARCHAR(10);
  res NUMBER;
BEGIN
  filename := 'o250930a';
  res := update_begin_step(filename, '10.19.7');
  IF res = 1 THEN
    BEGIN
      DBMS_OUTPUT.PUT_LINE(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
      DBMS_OUTPUT.PUT_LINE(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      MERGE INTO G_WORK_ORDER_OPERATION_STEPS gwoos
      USING (
          SELECT
              gwoos2.WORK_ORDER,
              gwoos2.BUSINESS_UNIT,
              gwoos2.STEP_ORDER,
              gwoos2.STEP_ORDER_SUB,
              MAX(gwoos2.GROUP_ID) AS MaxGroupId
          FROM G_WORK_ORDER_OPERATION_STEPS gwoos2
          GROUP BY
              gwoos2.WORK_ORDER,
              gwoos2.BUSINESS_UNIT,
              gwoos2.STEP_ORDER,
              gwoos2.STEP_ORDER_SUB
      ) mgi
      ON (
             mgi.WORK_ORDER     = gwoos.WORK_ORDER
         AND mgi.BUSINESS_UNIT  = gwoos.BUSINESS_UNIT
         AND mgi.STEP_ORDER     = gwoos.STEP_ORDER
         AND mgi.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
      )
      WHEN MATCHED THEN
          UPDATE SET gwoos.GROUP_ID = mgi.MaxGroupId
          WHERE gwoos.GROUP_ID <> mgi.MaxGroupId;

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      COMMIT;

    END;
  END If;
END;
/
Exit;