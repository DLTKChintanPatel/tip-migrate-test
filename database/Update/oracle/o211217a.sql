/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/17/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Dummy sql
*/

DECLARE 
    filename VARCHAR(10);
    res NUMBER;
    record_exists number := 0;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    already_not_null EXCEPTION;
    PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211217a';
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
        --            Put all SQL statements here
        -- ----------------------------------------------------------------------

          -- This is a dummy oracle script for the subsequent mssql script. 

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
      update_end_step(filename);
      COMMIT;
      
    END;
  End If;     
END;
/
Exit;