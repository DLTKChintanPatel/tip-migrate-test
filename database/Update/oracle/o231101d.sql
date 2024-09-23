/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/01/2023
   versions: 10.18
      issue: 2025910
       desc: Adding 'REQUIRE_TOOL_CLASS' column into 'GT_TYPE' and 'GT_TYPE_HIST' table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
  filename := 'o231101d';
  res := update_begin_step(filename, '10.18');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  
	  BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_TYPE ADD REQUIRE_TOOL_CLASS VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
	  END;
	  
	  BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_TYPE_HIST ADD REQUIRE_TOOL_CLASS VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
	  END;
	  
	  
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
EXIT;