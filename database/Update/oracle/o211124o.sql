/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index for AM_COMM_CRIT, AM_COMM_TO_CRIT_HIST, AM_CUSTOM_DATA, AM_OBJ_COMMENTS, AM_RESULT, AM_PROCESS_TO_CRIT_HIST table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211124o';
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
      execute immediate 'CREATE INDEX AM_COMM_CRIT002 on AM_COMM_CRIT (BUSINESS_UNIT, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST (BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS (BUSINESS_UNIT, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX AM_PROCESS_TO_CRIT_HIST001 ON AM_PROCESS_TO_CRIT_HIST (BUSINESS_UNIT, PROCESS_CODE, CRIT_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX AM_RESULT002 ON AM_RESULT (BUSINESS_UNIT, AMSN, CRIT_SN, CRIT_CODE, CRIT_TYPE)';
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