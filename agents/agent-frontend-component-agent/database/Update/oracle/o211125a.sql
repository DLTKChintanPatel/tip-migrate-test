/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-6348
      desc: Add Indices to NONCONFORM, IP_RECORD
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125a';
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
		execute immediate 'CREATE INDEX NONCONFORM012 ON NONCONFORM (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, NC_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX IP_RECORD006 ON IP_RECORD (WORK_ORDER, BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, INSP_STATUS)';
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