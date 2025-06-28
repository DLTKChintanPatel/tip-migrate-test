/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/06/2022
   versions: 10.0.0.17
      issue: TWJ-7735
       desc: Removed APPLIES_TO_SFE column from G_MOTD_EXT table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
  filename := 'o220506a';
  res := update_begin_step(filename, '10.0.0.17');
  IF res = 1 THEN
    BEGIN
      dbms_output.put_line(CONCAT('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
	  dbms_output.put_line(CONCAT('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

	  BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE G_MOTD_EXT DROP COLUMN APPLIES_TO_SFE';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
	  END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  COMMIT;
    END;
  END IF;
END;
/
EXIT;