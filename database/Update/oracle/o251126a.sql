/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/26/2025
   versions: 10.19
   issue: 2288695
   desc: Add column NOTIFI_TEMPLT_ASSIGNED to CM_TYPE_HIST table for task assignment email notifications.
*/

DECLARE
   sqlStmt  VARCHAR2(1000);
   v_filename VARCHAR2(10);
   v_res  INTEGER;
   v_ex  INTEGER;
BEGIN
   v_filename := 'o251126a';
   update_begin_step(v_filename, '10.19', v_res);
   IF v_res = 1 THEN
      DBMS_OUTPUT.PUT_LINE('skipped ' || v_filename);
      RETURN;
   ELSE
      DBMS_OUTPUT.PUT_LINE('execute ' || v_filename);

      ----------------------------------------------------------------------
      --              Put all SQL statements here
      ----------------------------------------------------------------------

      -- CM_TYPE_HIST --
      v_ex := columnExists('CM_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
      IF v_ex < 1 THEN
         EXECUTE IMMEDIATE 'ALTER TABLE CM_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
         DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED added to CM_TYPE_HIST');
      ELSE
         DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED already exists in CM_TYPE_HIST');
      END IF;

      -- Populate with default template for task assignments (check again after ALTER)
      v_ex := columnExists('CM_TYPE_HIST', 'NOTIFI_TEMPLT_ASSIGNED');
      IF v_ex >= 1 THEN
         EXECUTE IMMEDIATE 'UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_ASSIGNED = ''Default CM Task Plan Template''';
         DBMS_OUTPUT.PUT_LINE('Default template set for CM_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED');
      END IF;

      ----------------------------------------------------------------------
      --              Log the mod - do not modify this procedure call
      ----------------------------------------------------------------------
      update_end_step(v_filename, '10.19');
   END IF;
END;
/
