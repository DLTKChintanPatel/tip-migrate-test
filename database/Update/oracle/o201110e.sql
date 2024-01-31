/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 11/10/2020
   versions: 10.0.0.15
      issue: TWJ-985
       desc: Added IS_LOCKED and CAN_FLOW_OVER field to the G_UI_RECORDS_TO_ELEMENTS table
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201110e';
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
            Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD IS_LOCKED VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD CAN_FLOW_OVER VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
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