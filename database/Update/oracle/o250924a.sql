/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 09/24/2025
   versions: 10.19.6
      issue: TFS-2331817
       desc: Add enhanced TCM requalification modal fields (JMW-0001.08-0001.12)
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
    res := update_begin_step(filename, '10.19.6');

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

    -- Add fields to TCM_INVENTORY table (Bug TFS-2331817)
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

    -- Add NEW_LIFE_LIMIT_EXP_DATE column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.08)
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_LIFE_LIMIT_EXP_DATE DATE';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_LIFE_LIMIT_EXP_DATE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add NEW_MECHANICAL_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.09)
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

    -- Add NEW_HANDLING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.10)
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

    -- Add NEW_ACCUMULATED_TIME column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.11)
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

    -- Add NEW_STAGING_LIFE_MINUTES column to TCM_INVENTORY_REQUALIFICATION table (JMW-0001.12)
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

    -- Add REQUALIFICATION_MODE column to TCM_INVENTORY_REQUALIFICATION table (Modal functionality)
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD REQUALIFICATION_MODE VARCHAR2(20 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column REQUALIFICATION_MODE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add missing fields to TCM_INVENTORY_REQUALIFICATION table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_MECHANICAL_LIFE_MINUTES NUMBER(18,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_REMAINING_MECHANICAL_LIFE_MINUTES already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_HANDLING_LIFE_MINUTES NUMBER(18,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_REMAINING_HANDLING_LIFE_MINUTES already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_SHELF_LIFE_WIP_EXP_DATE DATE';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_SHELF_LIFE_WIP_EXP_DATE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_STORAGE_LIFE_EXP_DATE DATE';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_STORAGE_LIFE_EXP_DATE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD INVENTORY_STATUS_UPDATE VARCHAR2(50 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column INVENTORY_STATUS_UPDATE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD PRE_RELEASE_NUMBER_UPDATE VARCHAR2(50 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column PRE_RELEASE_NUMBER_UPDATE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CLEAR_PRE_RELEASE_NUMBER VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column CLEAR_PRE_RELEASE_NUMBER already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD NEW_REMAINING_CONTAINER_QTY NUMBER(18,4)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column NEW_REMAINING_CONTAINER_QTY already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CONTAINER_QTY_UPDATE_TYPE VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column CONTAINER_QTY_UPDATE_TYPE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD CONTAINER_QTY_UPDATE_VALUE NUMBER(18,4)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column CONTAINER_QTY_UPDATE_VALUE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD MECHANICAL_LIFE_UPDATE_TYPE VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column MECHANICAL_LIFE_UPDATE_TYPE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD MECHANICAL_LIFE_UPDATE_VALUE NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column MECHANICAL_LIFE_UPDATE_VALUE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD HANDLING_LIFE_UPDATE_TYPE VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column HANDLING_LIFE_UPDATE_TYPE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD HANDLING_LIFE_UPDATE_VALUE NUMBER(10,0)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column HANDLING_LIFE_UPDATE_VALUE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD REASON_FOR_ADJUSTMENT CLOB';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column REASON_FOR_ADJUSTMENT already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD DATE_OF_INV_MAN_REC_SHI DATE';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column DATE_OF_INV_MAN_REC_SHI already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD SHELF_LIFE_CALC_DATE_TYPE VARCHAR2(20 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column SHELF_LIFE_CALC_DATE_TYPE already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD LAUNCHED_FROM_HEADER VARCHAR2(1 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table TCM_INVENTORY_REQUALIFICATION does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column LAUNCHED_FROM_HEADER already exists on table TCM_INVENTORY_REQUALIFICATION.');
            NULL;
    END;

    -- Add comments to document the new columns
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.MECHANICAL_LIFE_MINUTES IS ''Mechanical Life Minutes value from Item Master for enhanced requalification''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.STAGING_LIFE_MINUTES IS ''Staging Life Minutes calculated value for enhanced requalification''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY.ACCUMULATED_TIME IS ''Accumulated Time calculated as Mechanical Life - Remaining Mechanical Life''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_LIFE_LIMIT_EXP_DATE IS ''New Life Limit Expiration Date for requalification modal (JMW-0001.08)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_MECHANICAL_LIFE_MINUTES IS ''New Mechanical Life Minutes for requalification modal (JMW-0001.09)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_HANDLING_LIFE_MINUTES IS ''New Handling Life Minutes for requalification modal (JMW-0001.10)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_ACCUMULATED_TIME IS ''New Accumulated Time calculated field for requalification modal (JMW-0001.11)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.NEW_STAGING_LIFE_MINUTES IS ''New Staging Life Minutes for requalification modal (JMW-0001.12)''';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN TCM_INVENTORY_REQUALIFICATION.REQUALIFICATION_MODE IS ''Requalification mode (Requalification/Update) for modal functionality''';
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