/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Pranay Rane
       date: 29/06/2026
   versions: 10.20
      issue: 2070341
       desc: 3D model viewer - store the selected 3D part name for an RI specific criteria.
 New Fields: CRIT_3D_PART_NAME to RI_CRITERIA
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o260629a';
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

      -- RI_CRITERIA: Add the selected 3D part name (mirrors RiCriteria.hbm.xml)
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_CRITERIA ADD (CRIT_3D_PART_NAME VARCHAR2(100))';
        DBMS_OUTPUT.PUT_LINE('RI_CRITERIA: Added CRIT_3D_PART_NAME');
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
            DBMS_OUTPUT.PUT_LINE('RI_CRITERIA: CRIT_3D_PART_NAME already exists, skipping');
          ELSE
            RAISE;
          END IF;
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
