/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Asik Gazi
   date: 01/13/2026
   versions: 10.20
   issue: Bug 2570689 - JDBC exception in APQ module due to missing NOTIFI_TEMPLT_ASSIGNED column
   desc: Adds NOTIFI_TEMPLT_ASSIGNED column to APQ_TYPE and APQ_TYPE_HIST tables.
         This column stores the notification template name/code for task plan assignments.
         Data type: VARCHAR2(100) as per Hibernate mapping (ApqTypeHist.hbm.xml line 238-242).

   PROBLEM TRACED TO:
   - Original Issue: Bug 2288695 - Email Notifications for Task Plan Assignments
   - Original Migration: m251204a.sql (Date: 12/04/2025)
   - Root Cause: Migration script m251204a.sql only added column to APQ_TYPE_HIST (not APQ_TYPE).
   - Hibernate Mapping: ApqTypeHist.hbm.xml expects NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100) column
   - This script adds the column to both tables with correct data type, or corrects existing
     columns if they were created with wrong data type (NUMBER).
*/

SET DEFINE OFF;
SET SERVEROUTPUT ON;

DECLARE
    v_exists NUMBER;
    v_type VARCHAR2(50);
    v_apq_ok NUMBER := 0;
    v_hist_ok NUMBER := 0;
BEGIN
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    DBMS_OUTPUT.PUT_LINE('Bug 2570689: Fix NOTIFI_TEMPLT_ASSIGNED Column in APQ Module');
    DBMS_OUTPUT.PUT_LINE('Author: Asik Gazi | Date: 01/13/2026');
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    DBMS_OUTPUT.PUT_LINE('');

    -- ========================================================================
    -- Process APQ_TYPE table
    -- ========================================================================
    DBMS_OUTPUT.PUT_LINE('Processing APQ_TYPE.NOTIFI_TEMPLT_ASSIGNED...');

    BEGIN
        SELECT COUNT(*), MAX(DATA_TYPE)
        INTO v_exists, v_type
        FROM USER_TAB_COLUMNS
        WHERE TABLE_NAME = 'APQ_TYPE' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            v_exists := 0;
            v_type := NULL;
    END;

    IF v_exists = 0 THEN
        -- Add new column
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN APQ_TYPE.NOTIFI_TEMPLT_ASSIGNED IS ''Notification template for task assignment''';
        DBMS_OUTPUT.PUT_LINE('  Column added with correct type (VARCHAR2(100))');
        v_apq_ok := 1;
    ELSIF v_type = 'VARCHAR2' THEN
        -- Already correct
        DBMS_OUTPUT.PUT_LINE('  Column exists with correct type (VARCHAR2)');
        v_apq_ok := 1;
    ELSE
        -- Wrong type - try to modify, fallback to drop/add
        DBMS_OUTPUT.PUT_LINE('  Incorrect type (' || v_type || ') - correcting...');
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE MODIFY NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
            DBMS_OUTPUT.PUT_LINE('  Type corrected to VARCHAR2(100) using MODIFY');
            v_apq_ok := 1;
        EXCEPTION
            WHEN OTHERS THEN
                DBMS_OUTPUT.PUT_LINE('  MODIFY failed - using DROP/ADD approach');
                EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE DROP COLUMN NOTIFI_TEMPLT_ASSIGNED';
                EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
                EXECUTE IMMEDIATE 'COMMENT ON COLUMN APQ_TYPE.NOTIFI_TEMPLT_ASSIGNED IS ''Notification template for task assignment''';
                DBMS_OUTPUT.PUT_LINE('  Column recreated with correct type (VARCHAR2(100))');
                v_apq_ok := 1;
        END;
    END IF;

    DBMS_OUTPUT.PUT_LINE('');

    -- ========================================================================
    -- Process APQ_TYPE_HIST table
    -- ========================================================================
    DBMS_OUTPUT.PUT_LINE('Processing APQ_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED...');

    BEGIN
        SELECT COUNT(*), MAX(DATA_TYPE)
        INTO v_exists, v_type
        FROM USER_TAB_COLUMNS
        WHERE TABLE_NAME = 'APQ_TYPE_HIST' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            v_exists := 0;
            v_type := NULL;
    END;

    IF v_exists = 0 THEN
        -- Add new column
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN APQ_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED IS ''Notification template for task assignment (history)''';
        DBMS_OUTPUT.PUT_LINE('  Column added with correct type (VARCHAR2(100))');
        v_hist_ok := 1;
    ELSIF v_type = 'VARCHAR2' THEN
        -- Already correct
        DBMS_OUTPUT.PUT_LINE('  Column exists with correct type (VARCHAR2)');
        v_hist_ok := 1;
    ELSE
        -- Wrong type - try to modify, fallback to drop/add
        DBMS_OUTPUT.PUT_LINE('  Incorrect type (' || v_type || ') - correcting...');
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST MODIFY NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
            DBMS_OUTPUT.PUT_LINE('  Type corrected to VARCHAR2(100) using MODIFY');
            v_hist_ok := 1;
        EXCEPTION
            WHEN OTHERS THEN
                DBMS_OUTPUT.PUT_LINE('  MODIFY failed - using DROP/ADD approach');
                EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST DROP COLUMN NOTIFI_TEMPLT_ASSIGNED';
                EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD NOTIFI_TEMPLT_ASSIGNED VARCHAR2(100)';
                EXECUTE IMMEDIATE 'COMMENT ON COLUMN APQ_TYPE_HIST.NOTIFI_TEMPLT_ASSIGNED IS ''Notification template for task assignment (history)''';
                DBMS_OUTPUT.PUT_LINE('  Column recreated with correct type (VARCHAR2(100))');
                v_hist_ok := 1;
        END;
    END IF;

    DBMS_OUTPUT.PUT_LINE('');

    -- ========================================================================
    -- Verification
    -- ========================================================================
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    DBMS_OUTPUT.PUT_LINE('Verification...');

    -- Verify APQ_TYPE
    SELECT COUNT(*), MAX(DATA_TYPE) INTO v_exists, v_type
    FROM USER_TAB_COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    IF v_exists > 0 AND v_type = 'VARCHAR2' THEN
        DBMS_OUTPUT.PUT_LINE('  APQ_TYPE: OK (VARCHAR2)');
        v_apq_ok := 1;
    ELSE
        DBMS_OUTPUT.PUT_LINE('  APQ_TYPE: ERROR');
        v_apq_ok := 0;
    END IF;

    -- Verify APQ_TYPE_HIST
    SELECT COUNT(*), MAX(DATA_TYPE) INTO v_exists, v_type
    FROM USER_TAB_COLUMNS
    WHERE TABLE_NAME = 'APQ_TYPE_HIST' AND COLUMN_NAME = 'NOTIFI_TEMPLT_ASSIGNED';

    IF v_exists > 0 AND v_type = 'VARCHAR2' THEN
        DBMS_OUTPUT.PUT_LINE('  APQ_TYPE_HIST: OK (VARCHAR2)');
        v_hist_ok := 1;
    ELSE
        DBMS_OUTPUT.PUT_LINE('  APQ_TYPE_HIST: ERROR');
        v_hist_ok := 0;
    END IF;

    DBMS_OUTPUT.PUT_LINE('');

    -- Final status
    IF v_apq_ok = 1 AND v_hist_ok = 1 THEN
        DBMS_OUTPUT.PUT_LINE('========================================================================');
        DBMS_OUTPUT.PUT_LINE('SUCCESS: Bug 2570689 fix completed!');
        DBMS_OUTPUT.PUT_LINE('');
        DBMS_OUTPUT.PUT_LINE('Next Steps:');
        DBMS_OUTPUT.PUT_LINE('  1. Restart TIP application');
        DBMS_OUTPUT.PUT_LINE('  2. Test APQ module (Query/Edit/Create)');
        DBMS_OUTPUT.PUT_LINE('  3. Verify no JDBC exceptions in logs');
        DBMS_OUTPUT.PUT_LINE('========================================================================');
    ELSE
        DBMS_OUTPUT.PUT_LINE('========================================================================');
        DBMS_OUTPUT.PUT_LINE('ERROR: Fix incomplete - see messages above');
        DBMS_OUTPUT.PUT_LINE('========================================================================');
        RAISE_APPLICATION_ERROR(-20001, 'Bug 2570689 fix failed');
    END IF;

EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('');
        DBMS_OUTPUT.PUT_LINE('ERROR: ' || SQLCODE || ' - ' || SQLERRM);
        RAISE;
END;
/
