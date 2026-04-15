/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 04/10/2026
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns to G_HOST_ROUTE_OPERATION_STEPS table
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_count NUMBER;
BEGIN
  filename := 'o260410a';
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

    -- Add START_DATE to G_HOST_ROUTE_OPERATION_STEPS (NULL allowed)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'G_HOST_ROUTE_OPERATION_STEPS' AND column_name = 'START_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE G_HOST_ROUTE_OPERATION_STEPS ADD START_DATE DATE NULL';
      dbms_output.put_line('Added column: G_HOST_ROUTE_OPERATION_STEPS.START_DATE');
    ELSE
      dbms_output.put_line('Column G_HOST_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...');
    END IF;

    -- Add END_DATE to G_HOST_ROUTE_OPERATION_STEPS (NULL allowed)
    SELECT COUNT(*) INTO v_column_count
    FROM user_tab_columns
    WHERE table_name = 'G_HOST_ROUTE_OPERATION_STEPS' AND column_name = 'END_DATE';

    IF v_column_count = 0 THEN
      EXECUTE IMMEDIATE 'ALTER TABLE G_HOST_ROUTE_OPERATION_STEPS ADD END_DATE DATE NULL';
      dbms_output.put_line('Added column: G_HOST_ROUTE_OPERATION_STEPS.END_DATE');
    ELSE
      dbms_output.put_line('Column G_HOST_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...');
    END IF;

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
