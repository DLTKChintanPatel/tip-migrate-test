/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 08/26/2025
   versions: 10.19.5
      issue: 2009115
       desc: Update template for 'inOut' Operation group in Q_OPERATION Table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
	
BEGIN
	filename := 'o250826a';
	res := update_begin_step(filename, '10.19.5');
	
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
				UPDATE Q_OPERATION SET TEMPLATE = 'col is not null' WHERE ID = 459;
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