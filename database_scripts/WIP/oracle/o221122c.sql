/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/22/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Insert Responsible User into Q_FIELD and associated order record in Q_TYPE_FIELDS.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  projectOrder NUMBER;
  maxIndex NUMBER;
  projectDescID NUMBER;
  no_data_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
	
BEGIN
	filename := 'o221122c';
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
