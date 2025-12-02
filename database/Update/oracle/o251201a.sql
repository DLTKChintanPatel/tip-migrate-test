/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 12/01/2025
   versions: 10.19
   issue: 2288695
   desc: Update existing FME Task Plan Template to include task assignment details
*/

DECLARE
  l_filename VARCHAR2(10);
  l_result NUMBER;
BEGIN
  l_filename := 'o251201a';

  update_begin_step(p_update_filename => l_filename, p_version => '10.19', p_result => l_result);

  IF l_result = 1 THEN
    DBMS_OUTPUT.PUT_LINE('skipped ' || l_filename);
    RETURN;
  END IF;

  DBMS_OUTPUT.PUT_LINE('execute ' || l_filename);
  -- ----------------------------------------------------------------------
  --			Put all SQL statements here
  -- ----------------------------------------------------------------------

  -- Update the FME Task Assignment Email Template to include task details
  UPDATE G_NOTIFICATION_TEMPLATE
  SET CONTENT = '<p><b>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; (&lt;Who Modified Details&gt;)</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Action&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
      DATE_REVISED = SYSDATE,
      REVISED_BY = 'SYSTEM'
  WHERE DESCRIPTION = 'Default FME Task Plan Template'
  AND MODULE_TYPE = 'FME';

  DBMS_OUTPUT.PUT_LINE('FME Task Plan Template updated with task assignment details');

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  update_end_step(p_update_filename => l_filename);
  COMMIT;
END;
/
