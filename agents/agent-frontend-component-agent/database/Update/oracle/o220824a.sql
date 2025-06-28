/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/24/2022
   versions: 10.0.0.17
      issue: TWJ-8347
       desc: Remove SERVICE_TYPE and LAST_ACTIVE_TIME columns from G_AGENT_SERVERS_V view
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	
BEGIN
	filename := 'o220824a';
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
			EXECUTE IMMEDIATE
				'CREATE OR REPLACE VIEW G_AGENT_SERVERS_V AS 
				SELECT
					AGENT_SERVERS_PK,
					AGENT_SERVER
				FROM
					G_AGENT_SERVERS';
		EXCEPTION
			WHEN editionable_error THEN NULL;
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
