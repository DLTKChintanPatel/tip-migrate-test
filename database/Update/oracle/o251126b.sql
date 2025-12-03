/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/26/2025
   versions: 10.19
   issue: 2288695
   desc: Update 'Default CM Task Plan Template' to display task codes for bulk email notifications.
*/

DECLARE
   sqlStmt  VARCHAR2(4000);
   v_filename VARCHAR2(10);
   v_res  INTEGER;
BEGIN
   v_filename := 'o251126b';
   update_begin_step(v_filename, '10.19', v_res);
   IF v_res = 1 THEN
      DBMS_OUTPUT.PUT_LINE('skipped ' || v_filename);
      RETURN;
   ELSE
      DBMS_OUTPUT.PUT_LINE('execute ' || v_filename);

      ----------------------------------------------------------------------
      --              Put all SQL statements here
      ----------------------------------------------------------------------

      -- No changes needed - template updates removed as per requirements

      ----------------------------------------------------------------------
      --              Log the mod - do not modify this procedure call
      ----------------------------------------------------------------------
      update_end_step(v_filename, '10.19');
   END IF;
END;
/
