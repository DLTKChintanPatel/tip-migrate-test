/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 24/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create a new Index on SR_SETUP, SR_VENDOR_RATE_ACTIVITY, SR_VENDOR_RATE_QM, STG_ALT_ITEM AND STG_ASL
*/


DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124i';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

	BEGIN
	  Execute Immediate 
		'CREATE UNIQUE INDEX SR_SETUP002 ON SR_SETUP (BUSINESS_UNIT, SR_SETUP_PK, SR_CATEGORY, SR_CATEGORY_REV)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX SR_VENDOR_RATE_ACTIVITY002 ON SR_VENDOR_RATE_ACTIVITY (RATE_FK, RATING_TYPE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX SR_VENDOR_RATE_ACTIVITY003 ON SR_VENDOR_RATE_ACTIVITY (BUSINESS_UNIT, RATING_TYPE, V_NUMBER, SITE_CODE, PART_NUMBER, COMM_REF)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX SR_VENDOR_RATE_QM002 ON SR_VENDOR_RATE_QM (RATE_FK, RATING_TYPE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX STG_ALT_ITEM001 ON STG_ALT_ITEM (BUSINESS_UNIT, TRANS_TYPE, R_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX STG_ALT_ITEM002 ON STG_ALT_ITEM (BUSINESS_UNIT, PART_NUMBER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 
		'CREATE INDEX STG_ASL001 ON STG_ASL (BUSINESS_UNIT, R_STATUS, TRANS_TYPE)';
	EXCEPTION
	  WHEN object_exists THEN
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
Exit;