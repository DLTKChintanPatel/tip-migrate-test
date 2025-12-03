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

  -- No changes needed - template updates removed as per requirements

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  update_end_step(p_update_filename => l_filename);
  COMMIT;
END;
/
