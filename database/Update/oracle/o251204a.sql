/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Milind Ghawale
   date: 11/25/2025
   versions: 10.20
   issue: 2288695
   desc: Add column NOTIFI_TEMPLT_ASSIGNED to APQ_TYPE_HIST table for task assignment email notifications.
*/

DECLARE
   v_filename VARCHAR2(10);
   v_res NUMBER;
   column_exists EXCEPTION;
   PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
   v_filename := 'o251204a';
   v_res := update_begin_step(v_filename, '10.20');
   IF v_res = 1 THEN
      DBMS_OUTPUT.PUT_LINE('skipped ' || v_filename);
      RETURN;
   ELSE
      DBMS_OUTPUT.PUT_LINE('execute ' || v_filename);

      ----------------------------------------------------------------------
      --              Put all SQL statements here
      ----------------------------------------------------------------------

      -- APQ_TYPE_HIST --
      BEGIN
         EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
         DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED added to APQ_TYPE_HIST');
      EXCEPTION
         WHEN column_exists THEN
            DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED already exists in APQ_TYPE_HIST');
      END;

      ----------------------------------------------------------------------
      --              Log the mod - do not modify this procedure call
      ----------------------------------------------------------------------
      update_end_step(v_filename);
      COMMIT;
   END IF;
END;
/
