/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index to IP_CRITERIA, IP_CRITERIA_HIST, IP_CUSTOM_DATA, RSK_RECORD
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211126a';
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
		execute immediate 'CREATE INDEX IPCRITERIA005 ON IP_CRITERIA (BUSINESS_UNIT, CRIT_SN, PART_NUMBER, PART_REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
  
	BEGIN
		execute immediate 'CREATE INDEX IPCRITERIA006 ON IP_CRITERIA (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, PART_NUMBER, PART_REVISION, CRIT_CODE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
  
	BEGIN
		execute immediate 'CREATE INDEX IP_CRITERIA_HIST04 ON IP_CRITERIA_HIST (CRIT_SN, BUSINESS_UNIT, CRIT_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
  
	BEGIN
		execute immediate 'CREATE INDEX IP_CRITERIA_HIST05 ON IP_CRITERIA_HIST (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, PART_NUMBER, PART_REVISION, CRIT_CODE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX IP_CUSTOM_DATA001 ON IP_CUSTOM_DATA (BUSINESS_UNIT, IPSN,  ELEMENT_ID, REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX RSK_RECORD002 ON RSK_RECORD (BUSINESS_UNIT, RSK_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX RSK_RECORD003 ON RSK_RECORD (RSK_TYPE , BUSINESS_UNIT, RSK_STATUS)';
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