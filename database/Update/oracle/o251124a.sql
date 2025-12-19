/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 11/24/2025
   versions: 10.20.0
      issue: 2439453
       desc: Add FME Style field to FME tables and Query Builder
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    cnt NUMBER;
    fieldId NUMBER;
    opId NUMBER;
    opId2 NUMBER;
    col_exists NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o251124a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --		Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- =====================================================================
        -- PART 1: Add FME_STYLE and OPERATION, STEP column to database tables
        -- =====================================================================

        -- Add FME_STYLE column to FME_TYPE
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TYPE' AND column_name = 'FME_STYLE';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TYPE ADD FME_STYLE VARCHAR2(50)';
            dbms_output.put_line('Added FME_STYLE column to FME_TYPE');
        ELSE
            dbms_output.put_line('Column FME_STYLE already exists in FME_TYPE');
        END IF;

        -- Add FME_STYLE column to FME_RECORD
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_RECORD' AND column_name = 'FME_STYLE';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_RECORD ADD FME_STYLE VARCHAR2(50)';
            dbms_output.put_line('Added FME_STYLE column to FME_RECORD');
        ELSE
            dbms_output.put_line('Column FME_STYLE already exists in FME_RECORD');
        END IF;

        -- Add FME_STYLE column to FME_TYPE_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TYPE_HIST' AND column_name = 'FME_STYLE';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TYPE_HIST ADD FME_STYLE VARCHAR2(50)';
            dbms_output.put_line('Added FME_STYLE column to FME_TYPE_HIST');
        ELSE
            dbms_output.put_line('Column FME_STYLE already exists in FME_TYPE_HIST');
        END IF;

        -- Add OPERATION column to FME_TASK_PLAN
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TASK_PLAN' AND column_name = 'OPERATION';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TASK_PLAN ADD OPERATION VARCHAR2(255)';
            dbms_output.put_line('Added OPERATION column to FME_TASK_PLAN');
        ELSE
            dbms_output.put_line('Column OPERATION already exists in FME_TASK_PLAN');
        END IF;

        -- Add STEP column to FME_TASK_PLAN
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TASK_PLAN' AND column_name = 'STEP';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TASK_PLAN ADD STEP VARCHAR2(255)';
            dbms_output.put_line('Added STEP column to FME_TASK_PLAN');
        ELSE
            dbms_output.put_line('Column STEP already exists in FME_TASK_PLAN');
        END IF;

        -- Add OPERATION column to FME_TASK_PLAN_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TASK_PLAN_HIST' AND column_name = 'OPERATION';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TASK_PLAN_HIST ADD OPERATION VARCHAR2(255)';
            dbms_output.put_line('Added OPERATION column to FME_TASK_PLAN_HIST');
        ELSE
            dbms_output.put_line('Column OPERATION already exists in FME_TASK_PLAN_HIST');
        END IF;

        -- Add STEP column to FME_TASK_PLAN_HIST
        SELECT COUNT(*) INTO col_exists FROM user_tab_columns WHERE table_name = 'FME_TASK_PLAN_HIST' AND column_name = 'STEP';
        IF col_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE FME_TASK_PLAN_HIST ADD STEP VARCHAR2(255)';
            dbms_output.put_line('Added STEP column to FME_TASK_PLAN_HIST');
        ELSE
            dbms_output.put_line('Column STEP already exists in FME_TASK_PLAN_HIST');
        END IF;

        -- Commit DDL changes before proceeding with DML
        commit;

        -- Populate FME_STYLE in FME_TYPE with default value
        BEGIN
            EXECUTE IMMEDIATE 'UPDATE FME_TYPE SET FME_STYLE = ''DFMEA'' WHERE FME_STYLE IS NULL';
            dbms_output.put_line('Populated FME_STYLE in FME_TYPE');
        EXCEPTION
            WHEN OTHERS THEN
                dbms_output.put_line('Error populating FME_STYLE in FME_TYPE: ' || SQLERRM);
        END;

        -- Populate FME_STYLE in FME_TYPE_HIST from FME_TYPE
        BEGIN
            EXECUTE IMMEDIATE 'UPDATE FME_TYPE_HIST SET FME_STYLE = (SELECT FME_STYLE FROM FME_TYPE WHERE FME_TYPE.TYPE = FME_TYPE_HIST.TYPE AND FME_TYPE.BUSINESS_UNIT = FME_TYPE_HIST.BUSINESS_UNIT AND ROWNUM = 1) WHERE FME_STYLE IS NULL';
            dbms_output.put_line('Populated FME_STYLE in FME_TYPE_HIST');
        EXCEPTION
            WHEN OTHERS THEN
                dbms_output.put_line('Error populating FME_STYLE in FME_TYPE_HIST: ' || SQLERRM);
        END;

        -- =====================================================================
        -- PART 2: Configure Query Builder
        -- =====================================================================

        -- Step 1: Create Q_OP_GROUP (points to FME_TYPE_HIST for dropdown values)
        SELECT COUNT(*) INTO cnt FROM Q_OP_GROUP WHERE NAME = 'fmeStyle';
        IF cnt < 1 THEN
            INSERT INTO Q_OP_GROUP (NAME, QUERY)
            VALUES ('fmeStyle', 'SELECT DISTINCT FME_STYLE AS "VAL" FROM FME_TYPE_HIST WHERE BUSINESS_UNIT IN (:buList) AND FME_STYLE IS NOT NULL ORDER BY FME_STYLE');
            dbms_output.put_line('Created Q_OP_GROUP for fmeStyle');
        ELSE
            -- Update existing Q_OP_GROUP to use FME_TYPE_HIST
            UPDATE Q_OP_GROUP
            SET QUERY = 'SELECT DISTINCT FME_STYLE AS "VAL" FROM FME_TYPE_HIST WHERE BUSINESS_UNIT IN (:buList) AND FME_STYLE IS NOT NULL ORDER BY FME_STYLE'
            WHERE NAME = 'fmeStyle';
            dbms_output.put_line('Updated Q_OP_GROUP query to use FME_TYPE_HIST');
        END IF;

        -- Step 2: Create Q_OPERATION - TEXT_CONTAINED_IN_LIST
        SELECT COUNT(*) INTO cnt FROM Q_OPERATION WHERE REGEXP_LIKE(ID, '^[0-9]+$');
        IF cnt > 0 THEN
            SELECT NVL(MAX(TO_NUMBER(ID)), 0) + 1 INTO opId FROM Q_OPERATION WHERE REGEXP_LIKE(ID, '^[0-9]+$');
        ELSE
            opId := 1;
        END IF;

        SELECT COUNT(*) INTO cnt FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'TEXT_CONTAINED_IN_LIST';
        IF cnt < 1 THEN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
            VALUES (TO_CHAR(opId), 'TEXT_CONTAINED_IN_LIST', 'fmeStyle', 'col IN (snip)', 'choicemulti', 'T');
            dbms_output.put_line('Created TEXT_CONTAINED_IN_LIST operation for fmeStyle');
        END IF;

        -- Step 3: Create Q_OPERATION - WHICH_IS_BLANK
        SELECT COUNT(*) INTO cnt FROM Q_OPERATION WHERE REGEXP_LIKE(ID, '^[0-9]+$');
        IF cnt > 0 THEN
            SELECT NVL(MAX(TO_NUMBER(ID)), 0) + 1 INTO opId2 FROM Q_OPERATION WHERE REGEXP_LIKE(ID, '^[0-9]+$');
        ELSE
            opId2 := 1;
        END IF;

        SELECT COUNT(*) INTO cnt FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'WHICH_IS_BLANK';
        IF cnt < 1 THEN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
            VALUES (TO_CHAR(opId2), 'WHICH_IS_BLANK', 'fmeStyle', '(col is null or col = '''')', 'text', 'F');
            dbms_output.put_line('Created WHICH_IS_BLANK operation for fmeStyle');
        END IF;

        -- Step 4: Delete existing Q_FIELD entry if it has wrong ID (>= 100000)
        SELECT COUNT(*) INTO cnt FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style' AND ID >= 100000;
        IF cnt > 0 THEN
            SELECT ID INTO fieldId FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
            dbms_output.put_line('Deleting Q_FIELD with wrong ID: ' || TO_CHAR(fieldId));

            -- Delete related records first
            DELETE FROM Q_TYPE_QUICKFIELD WHERE Q_FIELD_ID = fieldId;
            DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = fieldId;
            DELETE FROM Q_FIELD WHERE ID = fieldId;
        END IF;

        -- Step 5: Create Q_FIELD with correct ID (< 100000)
        SELECT NVL(MAX(ID), 0) + 1 INTO fieldId FROM Q_FIELD WHERE ID < 100000;
        SELECT COUNT(*) INTO cnt FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
        IF cnt < 1 THEN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES (fieldId, 'FME Style', 'FME_INFO_GROUP', 'text', 'FME_TYPE_HIST.FME_STYLE', 'F');
            dbms_output.put_line('Created Q_FIELD for FME Style with ID: ' || TO_CHAR(fieldId));
        ELSE
            SELECT ID INTO fieldId FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
            dbms_output.put_line('Q_FIELD for FME Style already exists with ID: ' || TO_CHAR(fieldId));

            -- Ensure DB_FIELD points to FME_TYPE_HIST.FME_STYLE
            UPDATE Q_FIELD
            SET DB_FIELD = 'FME_TYPE_HIST.FME_STYLE',
                GROUPING_KEY = 'FME_INFO_GROUP',
                Q_OP_GROUP_NAME = 'text'
            WHERE ID = fieldId;
            dbms_output.put_line('Updated Q_FIELD DB_FIELD to FME_TYPE_HIST.FME_STYLE');
        END IF;

        -- Step 6: Create Q_TYPE_QUICKFIELD (Find tab)
        SELECT COUNT(*) INTO cnt FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = fieldId;
        IF cnt < 1 THEN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES ('FME', fieldId, 11, 'fmeStyle', NULL, NULL);
            dbms_output.put_line('Created Q_TYPE_QUICKFIELD for FME Style');
        ELSE
            -- Update order and operation group
            UPDATE Q_TYPE_QUICKFIELD
            SET Q_ORDER = 11,
                Q_OP_GROUP_NAME = 'fmeStyle'
            WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = fieldId;
            dbms_output.put_line('Updated Q_TYPE_QUICKFIELD for FME Style');
        END IF;

        -- Step 7: Create Q_TYPE_FIELDS (Query Builder tab)
        SELECT COUNT(*) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = fieldId;
        IF cnt < 1 THEN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES ('FME', fieldId, 102, 'FME_INFO_GROUP', 'fmeStyle', NULL, NULL);
            dbms_output.put_line('Created Q_TYPE_FIELDS for FME Style');
        ELSE
            -- Update to ensure all values are correct
            UPDATE Q_TYPE_FIELDS
            SET GROUPING_KEY = 'FME_INFO_GROUP',
                Q_OP_GROUP_NAME = 'fmeStyle'
            WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = fieldId;
            dbms_output.put_line('Updated Q_TYPE_FIELDS for FME Style');
        END IF;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;
    END IF;
END;
/
