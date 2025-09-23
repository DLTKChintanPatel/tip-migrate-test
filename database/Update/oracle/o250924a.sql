/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 09/24/2025
   versions: 10.19.3
      issue: TFS-2331817
       desc: Add enhanced TCM requalification modal fields to TCM_INVENTORY and TCM_INVENTORY_REQUALIFICATION tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
    filename := 'o250924a';
    res := update_begin_step(filename, '10.19.3');

    IF res = 1 THEN
    BEGIN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    END;

    ELSE
    BEGIN
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Add MECHANICAL_LIFE_MINUTES column to TCM_INVENTORY table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD MECHANICAL_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column MECHANICAL_LIFE_MINUTES already exists on table TCM_INVENTORY.');
            NULL;
    END;

    -- Add STAGING_LIFE_MINUTES column to TCM_INVENTORY table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD STAGING_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column STAGING_LIFE_MINUTES already exists on table TCM_INVENTORY.');
            NULL;
    END;

    -- Add ACCUMULATED_TIME column to TCM_INVENTORY table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD ACCUMULATED_TIME NUMBER(10,0) DEFAULT 0';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column ACCUMULATED_TIME already exists on table TCM_INVENTORY.');
            NULL;
    END;

    -- Add NEW_MECHANICAL_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_MECHANICAL_LIFE_MINUTES NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_MECHANICAL_LIFE_MINUTES already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add NEW_HANDLING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_HANDLING_LIFE_MINUTES NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_HANDLING_LIFE_MINUTES already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add NEW_ACCUMULATED_TIME column to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_ACCUMULATED_TIME NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_ACCUMULATED_TIME already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add NEW_STAGING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_STAGING_LIFE_MINUTES NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_STAGING_LIFE_MINUTES already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add REQUALIFICATION_MODE column to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD REQUALIFICATION_MODE VARCHAR2(50 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column REQUALIFICATION_MODE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add comments to document the new columns
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.MECHANICAL_LIFE_MINUTES IS ''Mechanical Life Minutes value from Item Master for enhanced requalification''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.STAGING_LIFE_MINUTES IS ''Staging Life Minutes value for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.ACCUMULATED_TIME IS ''Accumulated time calculation for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_MECHANICAL_LIFE_MINUTES IS ''New Mechanical Life Minutes for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_HANDLING_LIFE_MINUTES IS ''New Handling Life Minutes for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_ACCUMULATED_TIME IS ''New Accumulated Time for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_STAGING_LIFE_MINUTES IS ''New Staging Life Minutes for enhanced requalification modal''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.REQUALIFICATION_MODE IS ''Requalification mode for enhanced modal (REQUALIFICATION, etc)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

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