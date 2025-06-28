/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/05/2020
   versions: 10.0.0.15
      issue: TWJ-1035
       desc: Add DISCREPANCY_DESC and DISPOSITION_DESC column to NC_TYPE_EXT and NC_TYPE_EXT_HIST table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201005c';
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
            Execute Immediate 'ALTER TABLE NC_TYPE_EXT ADD DISCREPANCY_DESC VARCHAR2(30 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD DISCREPANCY_DESC VARCHAR2(30 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE NC_TYPE_EXT ADD DISPOSITION_DESC VARCHAR2(30 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD DISPOSITION_DESC VARCHAR2(30 CHAR)';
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