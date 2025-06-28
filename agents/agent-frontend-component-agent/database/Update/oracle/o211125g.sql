/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Drop index APQ_PROCESS_REPORT1

*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o211125g';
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

    BEGIN
      Execute Immediate 'DROP INDEX APQ_PROCESS_REPORT1';
      EXCEPTION
        WHEN object_not_exists THEN
        NULL;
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
