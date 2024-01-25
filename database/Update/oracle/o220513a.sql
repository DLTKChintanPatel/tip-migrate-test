/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/13/2022
   versions: 10.0.0.17
      issue: TWJ-5804
       desc: Add new fields in SR_SETUP and SR_SETUP_HIST table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220513a';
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
          Execute Immediate 'ALTER TABLE SR_SETUP ADD LOCK_PARENT_V_NUMBER_FLD VARCHAR2(1 CHAR) DEFAULT ''F''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
          
        BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP ADD PARENT_V_NUMBER_VALIDATE VARCHAR2(1 CHAR) DEFAULT ''O''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

        BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP_HIST ADD LOCK_PARENT_V_NUMBER_FLD VARCHAR2(1 CHAR) DEFAULT ''F''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
          
        BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP_HIST ADD PARENT_V_NUMBER_VALIDATE VARCHAR2(1 CHAR) DEFAULT ''O''';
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