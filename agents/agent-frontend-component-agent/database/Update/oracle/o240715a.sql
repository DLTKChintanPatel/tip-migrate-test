/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/15/2024
   versions: 10.18.3
      issue: 2134421
       desc: Rename the column ALLOW_EDIT_KEY_TASK_DATA to ALLOW_EDIT_DISP_TASK_INSTRUCTIONS in NC_PWADMIN table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
	
BEGIN
  filename := 'o240715a';
  res := update_begin_step(filename, '10.18.3');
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
			EXECUTE IMMEDIATE 'ALTER TABLE NC_PWADMIN RENAME COLUMN ALLOW_EDIT_KEY_TASK_DATA TO ALLOW_EDIT_DISP_TASK_INSTRUCTIONS';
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
EXIT;