/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 02/01/2024
   versions: 10.18
      issue: 2060892
       desc: Rename REM_HANDLING_LIFE_MIN_CURE to REM_STAGING_LIFE_MIN_CURE and add column REM_HANDLING_LIFE_MIN_CURE  in IM_MATERIAL_ALLOCATION table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o02012024a-ah-1';
  res := update_BEGIN_step(filename, '10.18');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

	  BEGIN
		Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION RENAME COLUMN REM_HANDLING_LIFE_MIN_CURE TO REM_STAGING_LIFE_MIN_CURE';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
		WHEN duplicate_column_name THEN
		  NULL;
	  END;
	  
	  BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD REM_HANDLING_LIFE_MIN_CURE NUMBER(10 , 0)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  
