/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index to table TM_WORK_SHIFT, TM_TRAINING_TYPE, TM_SURVEY_FREQ, TM_TRAINING_METHOD, TM_ROOM_SETUP, TM_PERSONNEL_TYPE, TM_PERSONNEL_CLASS
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125k';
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
      execute immediate  'CREATE INDEX TM_WORK_SHIFT002 ON TM_WORK_SHIFT (WORK_SHIFT, BUSINESS_UNIT ,WORK_SHIFT_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

     BEGIN
      execute immediate  'CREATE INDEX TM_TRAINING_TYPE002 ON TM_TRAINING_TYPE (TRAINING_TYPE, BUSINESS_UNIT, TRAINING_TYPE_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

      BEGIN
      execute immediate 'CREATE INDEX TM_SURVEY_FREQ002 ON TM_SURVEY_FREQ (SURVEY_FREQ, BUSINESS_UNIT, SURVEY_FREQ_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
      END;

       BEGIN
      execute immediate  'CREATE INDEX TM_TRAINING_METHOD002 ON TM_TRAINING_METHOD (TRAINING_METHOD, BUSINESS_UNIT, TRAINING_METHOD_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
      END;

    BEGIN
      execute immediate  'CREATE  INDEX TM_ROOM_SETUP002 ON TM_ROOM_SETUP (ROOM_SETUP, BUSINESS_UNIT, ROOM_SETUP_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
   
    BEGIN
      execute immediate  'CREATE INDEX TM_PERSONNEL_TYPE002 ON TM_PERSONNEL_TYPE (PERSONNEL_TYPE, BUSINESS_UNIT, PERSONNEL_TYPE_DESC, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate   'CREATE INDEX TM_PERSONNEL_CLASS002 ON TM_PERSONNEL_CLASS (PERSONNEL_CLASS, BUSINESS_UNIT, PERSONNEL_CLASS_DESC, R_STATUS)';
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