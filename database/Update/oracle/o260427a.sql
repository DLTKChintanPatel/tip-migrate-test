/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: TIP Development Team
   date: 04/27/2026
   versions: 10.20
   issue: Personnel Class and Personnel Type Uppercase Display Issue
   desc: Convert existing PERSONNEL_CLASS and PERSONNEL_TYPE values to uppercase
         to ensure consistency between form input display and grid list display.
         This fixes the issue where values appear in uppercase during input
         (due to CSS styling) but display in lowercase/mixed case in the grid.

         Backend fix already ensures new records are saved in uppercase.
         This script converts existing lowercase records.
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_class_count NUMBER := 0;
  v_type_count NUMBER := 0;
BEGIN
  filename := 'o260427a';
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

      -- Update TM_PERSONNEL_CLASS - Convert PERSONNEL_CLASS to uppercase
      BEGIN
        UPDATE TM_PERSONNEL_CLASS
        SET PERSONNEL_CLASS = UPPER(TRIM(PERSONNEL_CLASS))
        WHERE PERSONNEL_CLASS != UPPER(TRIM(PERSONNEL_CLASS));

        v_class_count := SQL%ROWCOUNT;
        dbms_output.put_line('Updated ' || v_class_count || ' TM_PERSONNEL_CLASS records to uppercase');

      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error updating TM_PERSONNEL_CLASS: ' || SQLERRM);
          RAISE;
      END;

      -- Update TM_PERSONNEL_TYPE - Convert PERSONNEL_TYPE to uppercase
      BEGIN
        UPDATE TM_PERSONNEL_TYPE
        SET PERSONNEL_TYPE = UPPER(TRIM(PERSONNEL_TYPE))
        WHERE PERSONNEL_TYPE != UPPER(TRIM(PERSONNEL_TYPE));

        v_type_count := SQL%ROWCOUNT;
        dbms_output.put_line('Updated ' || v_type_count || ' TM_PERSONNEL_TYPE records to uppercase');

      EXCEPTION
        WHEN OTHERS THEN
          dbms_output.put_line('Error updating TM_PERSONNEL_TYPE: ' || SQLERRM);
          RAISE;
      END;

      dbms_output.put_line('Successfully converted Personnel Class and Personnel Type values to uppercase');
      dbms_output.put_line('Total records updated: ' || (v_class_count + v_type_count));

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
