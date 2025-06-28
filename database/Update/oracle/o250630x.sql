/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 06/30/2025
   versions: 10.19.3
      issue: AGENT_REFACTOR
       desc: Add GROUPING_ID to G_AGENT_LOG table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o250630x';
  res := update_begin_step(filename, '10.19.3');
	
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
		Execute Immediate 'ALTER TABLE G_AGENT_LOG ADD GROUPING_ID NUMBER(19, 0) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX G_AGENT_LOG003 ON G_AGENT_LOG (LOG_ID_FOR_EACH_RUN, GROUPING_ID, LOG_DATE)';
			EXCEPTION
				WHEN object_exists THEN NULL;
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