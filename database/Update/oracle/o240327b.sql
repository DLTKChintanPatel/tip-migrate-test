/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/27/2024
   versions: 10.19.1
   issue: 1913518
   desc: Change order of Personnel Id and Login Id in TM > PM > Quick Find
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o240327b';
	res := update_begin_step(filename, '10.19.1');
	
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
		
		UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 1
		WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID = 654;
		
		UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 2
		WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID = 653;
		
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