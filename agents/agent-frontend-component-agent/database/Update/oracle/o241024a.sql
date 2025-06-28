/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/24/2024
   versions: 10.19
      issue: 2226811
       desc: Adding REQUIRE_COMMENT_ON_DATE_EXTENDED field in FME_TYPE, FME_TYPE_HIST tables and REASON_DATE_EXTENDED field in FME_TASK_PLAN and FME_TASK_PLAN_HIST tables.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o241024a';
  res := update_begin_step(filename, '10.19');
	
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
		Execute Immediate 'ALTER TABLE FME_TYPE ADD REQUIRE_COMMENT_ON_DATE_EXTENDED VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE FME_TYPE_HIST ADD REQUIRE_COMMENT_ON_DATE_EXTENDED VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE FME_TASK_PLAN ADD REASON_DATE_EXTENDED VARCHAR2(255 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE FME_TASK_PLAN_HIST ADD REASON_DATE_EXTENDED VARCHAR2(255 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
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