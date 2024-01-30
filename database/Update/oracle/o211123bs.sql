/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_SN_TRANSACTIONS 
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123bs';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
  
 
	BEGIN
		execute immediate 'CREATE INDEX G_SN_TRANSACTIONS001 ON G_SN_TRANSACTIONS (BUSINESS_UNIT, WAREHOUSE, PART_NUMBER, PLANNING_GROUP, PROJECT_ID, TASK_ID)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_SN_TRANSACTIONS002 ON G_SN_TRANSACTIONS (BUSINESS_UNIT, PLANNING_GROUP, TASK_ID, PROJECT_ID, WAREHOUSE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
-- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
      COMMIT;
    
    END;
  End If;  
END;
/
Exit;