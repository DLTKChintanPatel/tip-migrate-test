/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1446
       desc: New column SPLIT_TO_NCNUMBER in Table NC_LINE and NC_LINE_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200925e';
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
            Execute Immediate 'ALTER TABLE NCLINE ADD SPLIT_TO_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE NCLINE_HIST ADD SPLIT_TO_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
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
