/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/28/2020
   versions: 10.0.0.15
   issue: TWJ-2555
   desc: Added new column CLONE_ASSOCIATED_SPEC_INST into table G_OPERATION_EXT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201228a';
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
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------

        BEGIN
          Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD CLONE_ASSOCIATED_SPEC_INST VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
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