/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/12/2020
   versions: 10.0.0.15
      issue: TWJ-774
       desc: Moved menu item access for Risk Assessment Level from CA to MD
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201013a';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      UPDATE AC_MENU_WEB SET MODULE_TYPE = 'MD', PARENT_MENU_ID = 953, MODULE_SEQ = 71 WHERE MENU_ID = 927 AND MODULE_TYPE = 'CA';

      UPDATE AC_MODULE_ACCESS SET MODULE_TYPE = 'MD' WHERE MENU_ID = 927 AND MODULE_TYPE = 'CA';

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