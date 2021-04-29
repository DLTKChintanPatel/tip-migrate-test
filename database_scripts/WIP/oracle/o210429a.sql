/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Set REVISION of G_OPERATION records to 1 when 0.
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
--   already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
--   PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210429a';
  res := update_begin_step(filename, '10.0.0.16');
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
      UPDATE G_OPERATION SET REVISION = 1 WHERE REVISION = 0;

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