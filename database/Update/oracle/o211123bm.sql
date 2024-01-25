/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_SERIAL_ASSIGN 
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123bm';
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
		execute immediate 'CREATE INDEX GSERIALASSIGN003 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
 
	BEGIN
		execute immediate 'CREATE INDEX GSERIALASSIGN003 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER, SERIALNUM)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX GSERIALASSIGN004 ON G_SERIAL_ASSIGN (WORK_ORDER, LAST_OPERATION, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX GSERIALASSIGN005 ON G_SERIAL_ASSIGN (CUST_SERIAL_NUMBER)';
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