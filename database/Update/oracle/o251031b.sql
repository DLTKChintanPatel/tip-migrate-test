/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns to G_ROUTE_OPERATION_STEPS and STG_ROUTE_CODE tables
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_table_count NUMBER;
  v_column_count NUMBER;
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
    -- 1. VERIFY TABLES EXIST
    -- =====================================================

    -- Check if G_ROUTE_OPERATION_STEPS table exists
    SELECT COUNT(*) INTO v_table_count
    FROM user_tables
    WHERE table_name = 'G_ROUTE_OPERATION_STEPS';

    IF v_table_count = 0 THEN
      dbms_output.put_line('ERROR: Table G_ROUTE_OPERATION_STEPS does not exist, skipping...');
      RETURN;
    END IF;

    -- Check if STG_ROUTE_CODE table exists
    SELECT COUNT(*) INTO v_table_count
    FROM user_tables
    WHERE table_name = 'STG_ROUTE_CODE';

    IF v_table_count = 0 THEN
      dbms_output.put_line('ERROR: Table STG_ROUTE_CODE does not exist, skipping...');
      RETURN;
    END IF;

    dbms_output.put_line('All required tables exist, proceeding with column additions...');

    -- =====================================================
    -- 2. ADD COLUMNS
    -- =====================================================

    -- Add START_DATE to G_ROUTE_OPERATION_STEPS (NOT NULL with DEFAULT)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'G_ROUTE_OPERATION_STEPS' AND column_name = 'START_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD START_DATE DATE DEFAULT SYSDATE NOT NULL';
      dbms_output.put_line('Added column: G_ROUTE_OPERATION_STEPS.START_DATE');
    ELSE
      dbms_output.put_line('Column G_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...');
    END IF;

    -- Add END_DATE to G_ROUTE_OPERATION_STEPS (NULL allowed)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'G_ROUTE_OPERATION_STEPS' AND column_name = 'END_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD END_DATE DATE NULL';
      dbms_output.put_line('Added column: G_ROUTE_OPERATION_STEPS.END_DATE');
    ELSE
      dbms_output.put_line('Column G_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...');
    END IF;

    -- Add START_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'STG_ROUTE_CODE' AND column_name = 'START_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE ADD START_DATE DATE NULL';
      dbms_output.put_line('Added column: STG_ROUTE_CODE.START_DATE');
    ELSE
      dbms_output.put_line('Column STG_ROUTE_CODE.START_DATE already exists, skipping...');
    END IF;

    -- Add END_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'STG_ROUTE_CODE' AND column_name = 'END_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE ADD END_DATE DATE NULL';
      dbms_output.put_line('Added column: STG_ROUTE_CODE.END_DATE');
    ELSE
      dbms_output.put_line('Column STG_ROUTE_CODE.END_DATE already exists, skipping...');
    END IF;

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
