/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: ENOSIS
   date: 12/06/2024
   versions: 10.19
   issue: 2277114
   desc: Change data type of VALUE field of CH_PRODUCT_STD and CH_PRODUCT_STD_AUDIT table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o241206a';
  res := update_begin_step(filename, '10.19');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		BEGIN
			Execute Immediate 'ALTER TABLE CH_PRODUCT_STD MODIFY VALUE NUMBER(12, 2)';
			EXCEPTION
				WHEN column_not_exists THEN
					NULL;
	    END;
		
		BEGIN
			Execute Immediate 'ALTER TABLE CH_PRODUCT_STD_AUDIT MODIFY VALUE NUMBER(12, 2)';
			EXCEPTION
				WHEN column_not_exists THEN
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