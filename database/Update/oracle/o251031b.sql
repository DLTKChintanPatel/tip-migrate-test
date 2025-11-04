/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns with constraints, indexes, and comments
         to G_ROUTE_OPERATION_STEPS and STG_ROUTE_CODE tables
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  constraint_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(constraint_exists, -2275);
BEGIN
  filename := 'o251031b';
  res := update_begin_step(filename, '10.20');

  IF res = 1 THEN
  BEGIN
    dbms_output.put_line(CONCAT('skipped ', filename));
    RETURN;
  END;

  ELSE
  BEGIN
    dbms_output.put_line(CONCAT('execute ', filename));
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- =====================================================
    -- 1. ADD COLUMNS
    -- =====================================================

    -- Add START_DATE to G_ROUTE_OPERATION_STEPS (NOT NULL with DEFAULT)
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD START_DATE DATE DEFAULT SYSDATE NOT NULL';
      dbms_output.put_line('Added column: G_ROUTE_OPERATION_STEPS.START_DATE');
    EXCEPTION
      WHEN column_exists THEN
        dbms_output.put_line('Column G_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...');
    END;

    -- Add END_DATE to G_ROUTE_OPERATION_STEPS (NULL allowed)
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD END_DATE DATE NULL';
      dbms_output.put_line('Added column: G_ROUTE_OPERATION_STEPS.END_DATE');
    EXCEPTION
      WHEN column_exists THEN
        dbms_output.put_line('Column G_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...');
    END;

    -- Add START_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE ADD START_DATE DATE NULL';
      dbms_output.put_line('Added column: STG_ROUTE_CODE.START_DATE');
    EXCEPTION
      WHEN column_exists THEN
        dbms_output.put_line('Column STG_ROUTE_CODE.START_DATE already exists, skipping...');
    END;

    -- Add END_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE ADD END_DATE DATE NULL';
      dbms_output.put_line('Added column: STG_ROUTE_CODE.END_DATE');
    EXCEPTION
      WHEN column_exists THEN
        dbms_output.put_line('Column STG_ROUTE_CODE.END_DATE already exists, skipping...');
    END;

    -- =====================================================
    -- 2. ADD CHECK CONSTRAINTS
    -- =====================================================

    -- Check constraint for G_ROUTE_OPERATION_STEPS
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD CONSTRAINT CHK_G_ROUTE_OP_STEPS_DATE_RANGE CHECK (END_DATE IS NULL OR END_DATE >= START_DATE)';
      dbms_output.put_line('Added check constraint: CHK_G_ROUTE_OP_STEPS_DATE_RANGE');
    EXCEPTION
      WHEN constraint_exists THEN
        dbms_output.put_line('Check constraint CHK_G_ROUTE_OP_STEPS_DATE_RANGE already exists, skipping...');
      WHEN OTHERS THEN
        dbms_output.put_line('Check constraint CHK_G_ROUTE_OP_STEPS_DATE_RANGE already exists or cannot be created');
    END;

    -- Check constraint for STG_ROUTE_CODE
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE ADD CONSTRAINT CHK_STG_ROUTE_CODE_DATE_RANGE CHECK (END_DATE IS NULL OR END_DATE >= START_DATE)';
      dbms_output.put_line('Added check constraint: CHK_STG_ROUTE_CODE_DATE_RANGE');
    EXCEPTION
      WHEN constraint_exists THEN
        dbms_output.put_line('Check constraint CHK_STG_ROUTE_CODE_DATE_RANGE already exists, skipping...');
      WHEN OTHERS THEN
        dbms_output.put_line('Check constraint CHK_STG_ROUTE_CODE_DATE_RANGE already exists or cannot be created');
    END;

    -- =====================================================
    -- 3. ADD PERFORMANCE INDEXES
    -- =====================================================

    -- Index for G_ROUTE_OPERATION_STEPS
    BEGIN
      EXECUTE IMMEDIATE 'CREATE INDEX IDX_G_ROUTE_OP_STEPS_DATES ON G_ROUTE_OPERATION_STEPS(START_DATE, END_DATE)';
      dbms_output.put_line('Created index: IDX_G_ROUTE_OP_STEPS_DATES');
    EXCEPTION
      WHEN object_exists THEN
        dbms_output.put_line('Index IDX_G_ROUTE_OP_STEPS_DATES already exists, skipping...');
    END;

    -- Index for STG_ROUTE_CODE
    BEGIN
      EXECUTE IMMEDIATE 'CREATE INDEX IDX_STG_ROUTE_CODE_DATES ON STG_ROUTE_CODE(START_DATE, END_DATE)';
      dbms_output.put_line('Created index: IDX_STG_ROUTE_CODE_DATES');
    EXCEPTION
      WHEN object_exists THEN
        dbms_output.put_line('Index IDX_STG_ROUTE_CODE_DATES already exists, skipping...');
    END;

    -- =====================================================
    -- 4. ADD COLUMN COMMENTS
    -- =====================================================

    -- Comments for G_ROUTE_OPERATION_STEPS.START_DATE
    BEGIN
      EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_ROUTE_OPERATION_STEPS.START_DATE IS ''Date when operation step becomes effective''';
      dbms_output.put_line('Added comment for G_ROUTE_OPERATION_STEPS.START_DATE');
    EXCEPTION
      WHEN OTHERS THEN
        dbms_output.put_line('Could not add comment for G_ROUTE_OPERATION_STEPS.START_DATE');
    END;

    -- Comments for G_ROUTE_OPERATION_STEPS.END_DATE
    BEGIN
      EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_ROUTE_OPERATION_STEPS.END_DATE IS ''Date when operation step expires (NULL = permanent)''';
      dbms_output.put_line('Added comment for G_ROUTE_OPERATION_STEPS.END_DATE');
    EXCEPTION
      WHEN OTHERS THEN
        dbms_output.put_line('Could not add comment for G_ROUTE_OPERATION_STEPS.END_DATE');
    END;

    -- Comments for STG_ROUTE_CODE.START_DATE
    BEGIN
      EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_ROUTE_CODE.START_DATE IS ''Operation step start date from host ERP''';
      dbms_output.put_line('Added comment for STG_ROUTE_CODE.START_DATE');
    EXCEPTION
      WHEN OTHERS THEN
        dbms_output.put_line('Could not add comment for STG_ROUTE_CODE.START_DATE');
    END;

    -- Comments for STG_ROUTE_CODE.END_DATE
    BEGIN
      EXECUTE IMMEDIATE 'COMMENT ON COLUMN STG_ROUTE_CODE.END_DATE IS ''Operation step end date from host ERP (NULL = permanent)''';
      dbms_output.put_line('Added comment for STG_ROUTE_CODE.END_DATE');
    EXCEPTION
      WHEN OTHERS THEN
        dbms_output.put_line('Could not add comment for STG_ROUTE_CODE.END_DATE');
    END;

    dbms_output.put_line('Successfully added date effectiveness columns to G_ROUTE_OPERATION_STEPS and STG_ROUTE_CODE tables');

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;
  END;

  END IF;
END;
/
EXIT;
