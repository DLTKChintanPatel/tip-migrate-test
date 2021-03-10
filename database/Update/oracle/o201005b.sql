/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/10/2020
   versions: 10.0.0.15
      issue: TWJ-1842
       desc: Altering table APQ_APPR's unique index
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o201005b';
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
    
    BEGIN
      Execute Immediate 'DROP INDEX APQ_APPR001';
      Execute Immediate 'CREATE INDEX APQ_APPR001 ON APQ_APPR (APQSN, PRESP, REVISION, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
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