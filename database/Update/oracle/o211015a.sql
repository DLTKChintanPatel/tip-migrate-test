/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 10/15/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Update tables SN_EVENT_PART_NUMBER_REL and SN_EVENT_SEGMENT_REL and indices SN_EVENT_PART_NUMBER_REL001 and SN_EVENT_SEGMENT_REL001
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211015a';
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
        Execute Immediate 'ALTER TABLE SN_EVENT_PART_NUMBER_REL ADD REVISION NUMBER(10,0) DEFAULT (0) NOT NULL';
      EXCEPTION
	    WHEN column_exists THEN
	      NULL;
      END;

      BEGIN
        Execute Immediate 'DROP INDEX SN_EVENT_PART_NUMBER_REL001';
      EXCEPTION
	    WHEN object_not_exists THEN
	      NULL;
      END;
        
      BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX SN_EVENT_PART_NUMBER_REL001 ON SN_EVENT_PART_NUMBER_REL (EVENT_TYPE, BUSINESS_UNIT, PART_NUMBER, ORIG_BUSINESS_UNIT, REVISION)';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'ALTER TABLE SN_EVENT_SEGMENT_REL ADD REVISION NUMBER(10,0) DEFAULT (0) NOT NULL';
      EXCEPTION
	    WHEN column_exists THEN
	      NULL;
      END;

      BEGIN
        Execute Immediate 'DROP INDEX SN_EVENT_SEGMENT_REL001';
      EXCEPTION
	    WHEN object_not_exists THEN
	      NULL;
      END;
        
      BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX SN_EVENT_SEGMENT_REL001 ON SN_EVENT_SEGMENT_REL (EVENT_TYPE, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT, REVISION)';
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
