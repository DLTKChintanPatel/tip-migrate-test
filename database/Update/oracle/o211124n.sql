/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index on tables: 
       RI_SRC_RESULT
       RI_TRANSACT
       RSK_APPR
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124n';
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
		execute immediate 'CREATE INDEX RI_SRC_RESULT002 ON RI_SRC_RESULT (BUSINESS_UNIT , SRCSN, CRIT_CODE, CRIT_SN, CRIT_TYPE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

  BEGIN
		execute immediate 'CREATE INDEX RI_TRANSACT008 ON RI_TRANSACT (BUSINESS_UNIT, RECEIVER_NUM)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

  BEGIN
		execute immediate 'CREATE INDEX RSK_APPR002 ON RSK_APPR (RSKSN, BUSINESS_UNIT)';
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