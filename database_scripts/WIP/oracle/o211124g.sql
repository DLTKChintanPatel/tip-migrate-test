/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index to GT_NUM_RESULT, GT_PREVENT_MAINTENANCE, GT_PREVENT_MAINTENANCE_HIST
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124g';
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
		execute immediate 'CREATE INDEX GT_NUM_RESULT003 ON GT_NUM_RESULT (BUSINESS_UNIT, GTSN, CRIT_CODE, CRIT_TYPE, CRIT_SN)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

  BEGIN
		execute immediate 'CREATE INDEX GT_PREVENT_MAINTENANCE002 ON GT_PREVENT_MAINTENANCE (BUSINESS_UNIT, TOOL_NUM)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

  BEGIN
		execute immediate 'CREATE INDEX GT_PREVENT_MAINTENANCE_HIST002 ON GT_PREVENT_MAINTENANCE_HIST (BUSINESS_UNIT, TOOL_NUM, GTSN)';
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