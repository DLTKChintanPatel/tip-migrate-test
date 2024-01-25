/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table STG_WORD_ORDER_OPERATION_STEPS, TCM_ALLOC_STAT, TCM_INV_STAT, TCM_INVENTORY
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124f';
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
      execute immediate  'CREATE  INDEX STG_WO_OPERATION_STEPS001 ON STG_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, TRANS_TYPE, WORK_ORDER_ROUTE_HEADER_ID, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    
    BEGIN
      execute immediate   'CREATE INDEX TCM_ALLOC_STAT002 ON TCM_ALLOC_STAT (DEFAULT_FOR_NEW_ALLOC, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

        BEGIN
      execute immediate  'CREATE INDEX TCM_INV_STAT002 ON TCM_INV_STAT (BUSINESS_UNIT, DEFAULT_FOR_TRACE_CONFIG, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    
    BEGIN
      execute immediate 'CREATE INDEX TCM_INV_STAT003 ON TCM_INV_STAT (DEFAULT_FOR_NEW, STATUS, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;


    BEGIN
      execute immediate  'CREATE INDEX TCM_INVENTORY002 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, BUSINESS_UNIT ,R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    
    BEGIN
      execute immediate 'CREATE INDEX TCM_INVENTORY003 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, BUSINESS_UNIT ,PART_NUMBER, R_STATUS)';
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