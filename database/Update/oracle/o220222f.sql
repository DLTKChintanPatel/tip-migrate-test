/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 22/02/2022
   versions: 10.0.0.17
      issue: TWJ-7606
       desc: Rename AlW_PROC_OPEN_ACTION_ITEM to ALW_PROC_OPEN_ACTION_ITEM in G_OPERATION_EXT table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
  
BEGIN
  filename := 'o220222f';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_OPERATION_EXT RENAME COLUMN AlW_PROC_OPEN_ACTION_ITEM TO ALW_PROC_OPEN_ACTION_ITEM';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
		WHEN duplicate_column_name THEN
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