/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/26/2022
   versions: 10.0.0.17
   issue: TWJ-8643
   desc:  Populate G_AGENT_LOG from G_AGENT_LOG_DETAIL and G_AGENT_LOG_HEADER
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o221026b';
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
        'INSERT INTO G_AGENT_LOG (
                     LOG_DATE,
                     LOG_LEVEL,
                     LOG_TRACE,
                     LOG_ID_FOR_EACH_RUN,
                     SERVICE_TYPE,
                     PROCESS_TYPE,
                     AGENT_TYPE,
                     BUSINESS_UNIT )
      SELECT G_AGENT_LOG_DETAIL.LOG_DATE , 
      G_AGENT_LOG_DETAIL.LOG_LEVEL,
      G_AGENT_LOG_DETAIL.LOG_TRACE, 
      G_AGENT_LOG_DETAIL.LOG_ID,
      G_AGENT_LOG_HEADER.SERVICE_TYPE, 
      G_AGENT_LOG_HEADER.PROCESS_TYPE, 
      G_AGENT_LOG_HEADER.AGENT_TYPE,
      G_AGENT_LOG_HEADER.BUSINESS_UNIT 
      FROM G_AGENT_LOG_HEADER 
      INNER JOIN G_AGENT_LOG_DETAIL  
      ON G_AGENT_LOG_HEADER.LOG_ID = G_AGENT_LOG_DETAIL.LOG_ID'; 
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

Exit;