/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/31/2022
   versions: 10.0.0.17
      issue: TWJ-7101
       desc: Add new fields in RI_SETUP table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220331a';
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
          Execute Immediate 'ALTER TABLE RI_SETUP ADD LOCK_PART_CRIT_CODE_FLD VARCHAR2(1 CHAR) DEFAULT ''F''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
          
        BEGIN
          Execute Immediate 'ALTER TABLE RI_SETUP ADD PART_CRIT_CODE_VALIDATE VARCHAR2(1 CHAR) DEFAULT ''O''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

        BEGIN
          Execute Immediate 'ALTER TABLE RI_SETUP ADD APPLIES_TO_SI_PART_CRIT_CODE VARCHAR2(1 CHAR) DEFAULT ''F''';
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