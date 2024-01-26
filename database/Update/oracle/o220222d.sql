/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/22/2022
   versions: 10.0.0.17
      issue: TWJ-6397
       desc: Add PROGRAM_CODE_ACCESS column in AC_IDS_BUM_EXT and AC_IDS_BUM_AUDIT_EXT table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220222d';
  res := update_begin_step(filename, '10.0.0.17');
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
            Execute Immediate 'ALTER TABLE AC_IDS_BUM_EXT ADD PROGRAM_CODE_ACCESS VARCHAR2(1 CHAR) DEFAULT ''D'' NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD PROGRAM_CODE_ACCESS VARCHAR2(1 CHAR) DEFAULT ''D'' NOT NULL';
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
