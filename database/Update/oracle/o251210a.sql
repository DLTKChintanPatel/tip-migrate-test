/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Milind Ghawale
   date: 02/10/2026
   versions: 10.20
   issue: 2288695
   desc: Add columns SEND_TASK_EMAIL_ASSIGNED and NOTIFI_TEMPLT_ASSIGNED to DM_TYPE_HIST table for task assignment email notifications.
*/

DECLARE
   sqlStmt  VARCHAR2(1000);
   v_filename VARCHAR2(10);
   v_res  INTEGER;
   v_ex  INTEGER;
BEGIN
   v_filename := 'o251210a';
   v_res := update_begin_step(v_filename, '10.20');
   IF v_res = 1 THEN
      DBMS_OUTPUT.PUT_LINE('skipped ' || v_filename);
      RETURN;
   ELSE
      DBMS_OUTPUT.PUT_LINE('execute ' || v_filename);

      ----------------------------------------------------------------------
      --              Put all SQL statements here
      ----------------------------------------------------------------------

      -- DM_TYPE_HIST - Add SEND_TASK_EMAIL_ASSIGNED column --
      SELECT COUNT(*) INTO v_ex
      FROM user_tab_columns
      WHERE table_name = 'DM_TYPE_HIST' AND column_name = 'SEND_TASK_EMAIL_ASSIGNED';

      IF v_ex < 1 THEN
         EXECUTE IMMEDIATE 'ALTER TABLE DM_TYPE_HIST ADD SEND_TASK_EMAIL_ASSIGNED VARCHAR2(1) DEFAULT ''T'' NOT NULL';
         DBMS_OUTPUT.PUT_LINE('Column SEND_TASK_EMAIL_ASSIGNED added to DM_TYPE_HIST');
      ELSE
         DBMS_OUTPUT.PUT_LINE('Column SEND_TASK_EMAIL_ASSIGNED already exists in DM_TYPE_HIST');
      END IF;

      -- DM_TYPE_HIST - Add NOTIFI_TEMPLT_ASSIGNED column --
      SELECT COUNT(*) INTO v_ex
      FROM user_tab_columns
      WHERE table_name = 'DM_TYPE_HIST' AND column_name = 'NOTIFI_TEMPLT_ASSIGNED';

      IF v_ex < 1 THEN
         EXECUTE IMMEDIATE 'ALTER TABLE DM_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
         DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED added to DM_TYPE_HIST');
      ELSE
         DBMS_OUTPUT.PUT_LINE('Column NOTIFI_TEMPLT_ASSIGNED already exists in DM_TYPE_HIST');
      END IF;

      ----------------------------------------------------------------------
      --              Log the mod - do not modify this procedure call
      ----------------------------------------------------------------------
      update_end_step(v_filename);
   END IF;
END;
/

Exit;
