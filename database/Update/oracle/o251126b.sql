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

      -- Update CM Task Plan Template to include Task Code display
      -- NOTE: Placeholders use HTML entities (&lt; and &gt;) not angle brackets
      -- NOTE: The "Note" text is added dynamically by code, not in template
      UPDATE G_NOTIFICATION_TEMPLATE
      SET CONTENT = '<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; (&lt;Who Modified Details&gt;) on &lt;Date Modified&gt;.</p>

<p><strong>Assigned Task Codes: &lt;Task Code&gt;</strong></p>

<p>Summary: &lt;CM Summary&gt;</p>

<p>&lt;Record Link&gt;</p>'
      WHERE DESCRIPTION = 'Default CM Task Plan Template'
      AND MODULE_TYPE = 'CM';

      DBMS_OUTPUT.PUT_LINE('Updated Default CM Task Plan Template content');

      ----------------------------------------------------------------------
      --              Log the mod - do not modify this procedure call
      ----------------------------------------------------------------------
      update_end_step(v_filename, '10.19');
   END IF;
END;
/
