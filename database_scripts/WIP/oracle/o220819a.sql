/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/19/2022
   versions: 10.0.0.17
      issue: TWJ-8347
       desc: Remove SERVICE_TYPE and LAST_ACTIVE_TIME columns from G_AGENT_SERVERS_V view
			 Delete G_AGENT_SERVICE_TO_SERVER table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	
BEGIN
	filename := 'o220819a';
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
		END;
		
		
		BEGIN
			EXECUTE IMMEDIATE 
				'DROP TABLE G_AGENT_SERVICE_TO_SERVER';
			EXCEPTION
				WHEN table_not_exists THEN
					NULL;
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
