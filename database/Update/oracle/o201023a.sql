/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K. and tab
       date: 10/23/2020
   versions: 10.0.0.15
      issue: TWJ-1935
       desc: Changing APPLIES_TO_MFG_PLAN column to APPLIES_TO_MFG and changing column default and values to 'T'
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  duplicate_column EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column, -957);
BEGIN
  filename := 'o201023a';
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
        EXECUTE IMMEDIATE 'ALTER TABLE G_OPERATION_EXT DROP COLUMN APPLIES_TO_MFG_PLAN';
      EXCEPTION
        WHEN column_not_exists THEN
          dbms_output.put_line('skipped drop column not exists');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_OPERATION_EXT ADD APPLIES_TO_MFG VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          dbms_output.put_line('skipped add column exists');
        WHEN duplicate_column THEN
          dbms_output.put_line('skipped add duplicate column');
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