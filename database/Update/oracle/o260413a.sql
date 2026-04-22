/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Mohammed Wasim Shaikh
       date: 04/13/2026
   versions: 10.20
      issue: 2643242 - UX Changes for FAA - PIN
       desc: FAA PIN Authentication — Add PIN configuration columns to G_SETUP,
             PIN storage columns to AC_IDS, and PIN history columns to AC_IDS_AUDIT.
*/

set serveroutput on;

DECLARE
    filename    VARCHAR2(10);
    res         NUMBER;
    colExists   NUMBER;

BEGIN
    filename := 'o260413a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(CONCAT('skipped ', filename));
        RETURN;
    END IF;

    dbms_output.put_line(CONCAT('execute ', filename));
    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- G_SETUP: PIN authentication configuration columns
    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'G_SETUP' AND COLUMN_NAME = 'ENABLE_PIN_AUTH_OTS';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD ENABLE_PIN_AUTH_OTS CHAR(1) DEFAULT ''F'' NOT NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'G_SETUP' AND COLUMN_NAME = 'PIN_MIN_LENGTH';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD PIN_MIN_LENGTH NUMBER(2,0) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'G_SETUP' AND COLUMN_NAME = 'PIN_FRC_CHANGE';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD PIN_FRC_CHANGE NUMBER(3,0) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'G_SETUP' AND COLUMN_NAME = 'PIN_NUM_TO_REMEMBER';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD PIN_NUM_TO_REMEMBER NUMBER(2,0) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'G_SETUP' AND COLUMN_NAME = 'ENFORCE_PIN_COMPLEXITY';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD ENFORCE_PIN_COMPLEXITY CHAR(1) DEFAULT ''F'' NOT NULL';
    END IF;

    -- AC_IDS: PIN storage columns
    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS' AND COLUMN_NAME = 'PIN';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS ADD PIN VARCHAR2(64) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS' AND COLUMN_NAME = 'PIN_SALT';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS ADD PIN_SALT VARCHAR2(64) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS' AND COLUMN_NAME = 'PIN_CHG_DATE';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS ADD PIN_CHG_DATE TIMESTAMP NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS' AND COLUMN_NAME = 'CHG_PIN_NEXT_LOGIN';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS ADD CHG_PIN_NEXT_LOGIN CHAR(1) DEFAULT ''F'' NOT NULL';
    END IF;

    -- AC_IDS_AUDIT: PIN history columns
    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS_AUDIT' AND COLUMN_NAME = 'PIN';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT ADD PIN VARCHAR2(64) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS_AUDIT' AND COLUMN_NAME = 'PIN_SALT';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT ADD PIN_SALT VARCHAR2(64) NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS_AUDIT' AND COLUMN_NAME = 'PIN_CHG_DATE';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT ADD PIN_CHG_DATE TIMESTAMP NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS_AUDIT' AND COLUMN_NAME = 'CHG_PIN_NEXT_LOGIN';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT ADD CHG_PIN_NEXT_LOGIN CHAR(1) DEFAULT ''F'' NOT NULL';
    END IF;

    SELECT COUNT(*) INTO colExists FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'AC_IDS_AUDIT' AND COLUMN_NAME = 'PIN_CHGED';
    IF colExists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE AC_IDS_AUDIT ADD PIN_CHGED CHAR(1) DEFAULT ''F'' NOT NULL';
    END IF;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

END;

/
EXIT;
