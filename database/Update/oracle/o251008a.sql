/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/08/2025
   versions: 10.20
      issue: 2481414
       desc: Setup script for batch processing of SN_CUSTOM_DATA_SUMMARY
             Creates tables, indexes, and populates batch control table with work orders.
*/

DECLARE
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  v_work_order_count NUMBER;
  v_batch_count NUMBER;
BEGIN
  filename := 'o251008a';
  res := update_begin_step(filename, '10.20');
  IF res = 1 THEN
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      -- Create SN_CUSTOM_DATA_SUMMARY table
      BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE SN_CUSTOM_DATA_SUMMARY (
          SN_CUSTOM_DATA_SUMMARY_PK NUMBER(10) PRIMARY KEY,
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          SNSN NUMBER(10) NOT NULL,
          BATCH_NUMBER VARCHAR2(3 CHAR),
          ELEMENT_ID VARCHAR2(60 CHAR) NOT NULL,
          DISPLAY_NAME VARCHAR2(100 CHAR),
          ELEMENT_VALUE VARCHAR2(255 CHAR),
          DATA_TYPE VARCHAR2(10 CHAR)
        )';
        dbms_output.put_line('Created SN_CUSTOM_DATA_SUMMARY table');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA_SUMMARY table already exists');
      END;

      -- Create sequence for SN_CUSTOM_DATA_SUMMARY
      BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE SN_CUSTOM_DATA_SUMMARY_SEQ
          START WITH 1
          INCREMENT BY 1
          NOCACHE
          NOCYCLE';
        dbms_output.put_line('Created SN_CUSTOM_DATA_SUMMARY_SEQ sequence');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA_SUMMARY_SEQ sequence already exists');
      END;

      -- Create trigger for SN_CUSTOM_DATA_SUMMARY
      BEGIN
        EXECUTE IMMEDIATE '
        CREATE OR REPLACE TRIGGER TR_SN_CUSTOM_DATA_SUMMARY_TRG
        BEFORE INSERT OR UPDATE ON SN_CUSTOM_DATA_SUMMARY
        FOR EACH ROW
          WHEN ((NEW.SN_CUSTOM_DATA_SUMMARY_PK IS NULL) OR (NEW.SN_CUSTOM_DATA_SUMMARY_PK < 1))
        BEGIN
          :NEW.SN_CUSTOM_DATA_SUMMARY_PK := SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL;
        END;
        ';
        -- Verify the trigger compiled as VALID (CREATE OR REPLACE does not raise an exception
        -- for compilation errors -- it silently creates an INVALID trigger instead)
        DECLARE
          v_trigger_status VARCHAR2(20);
        BEGIN
          SELECT STATUS INTO v_trigger_status
          FROM user_objects
          WHERE object_name = 'TR_SN_CUSTOM_DATA_SUMMARY_TRG'
            AND object_type = 'TRIGGER';

          IF v_trigger_status != 'VALID' THEN
            RAISE_APPLICATION_ERROR(-20003, 'Trigger TR_SN_CUSTOM_DATA_SUMMARY_TRG was created but compiled as ' ||
              v_trigger_status || '. Check USER_ERRORS for details.');
          END IF;

          dbms_output.put_line('Created TR_SN_CUSTOM_DATA_SUMMARY_TRG trigger (status: ' || v_trigger_status || ')');
        END;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE_APPLICATION_ERROR(-20003, 'Failed to create trigger TR_SN_CUSTOM_DATA_SUMMARY_TRG: ' || SQLERRM);
      END;

      -- Create unique index on SN_CUSTOM_DATA_SUMMARY
      BEGIN
        EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX SN_CUSTOM_DATA_SUMMARY001
          ON SN_CUSTOM_DATA_SUMMARY(BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID)';
        dbms_output.put_line('Created SN_CUSTOM_DATA_SUMMARY001 index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA_SUMMARY001 index already exists');
      END;

      -- Create SN_CUSTOM_DATA_BATCH_CTRL table
      BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE SN_CUSTOM_DATA_BATCH_CTRL (
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          WORK_ORDER VARCHAR2(50 CHAR) NOT NULL,
          BATCH_NUMBER NUMBER(10) NOT NULL,
          ERROR_MESSAGE VARCHAR2(200 CHAR)
        )';
        dbms_output.put_line('Created SN_CUSTOM_DATA_BATCH_CTRL table');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA_BATCH_CTRL table already exists');
      END;

      -- Create index on SN_CUSTOM_DATA_BATCH_CTRL
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX SN_CUSTOM_DATA_BATCH_CTRL001
          ON SN_CUSTOM_DATA_BATCH_CTRL(BATCH_NUMBER, BUSINESS_UNIT, WORK_ORDER)';
        dbms_output.put_line('Created SN_CUSTOM_DATA_BATCH_CTRL001 index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA_BATCH_CTRL001 index already exists');
      END;

      -- Create LATEST_OP_STEPS table (stores the latest operation steps for improved performance)
      BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE LATEST_OP_STEPS (
          BUSINESS_UNIT VARCHAR2(3 CHAR),
          STEP_ORDER NUMBER(10,0),
          STEP_ORDER_SUB NUMBER(10,0),
          G_OPERATION_HIST_PK NUMBER(10,0),
          minStepSn NUMBER(10,0)
        )';
        dbms_output.put_line('Created LATEST_OP_STEPS table');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('LATEST_OP_STEPS table already exists');
      END;

      -- Create STG_SN_CUSTOM_DATA_SUMMARY table (staging table for improved performance)
      BEGIN
        EXECUTE IMMEDIATE 'CREATE TABLE STG_SN_CUSTOM_DATA_SUMMARY (
          BUSINESS_UNIT VARCHAR2(3 CHAR),
          SNSN NUMBER(10,0),
          STEP_ORDER NUMBER(10,0),
          STEP_ORDER_SUB NUMBER(10,0),
          BATCH_NUMBER VARCHAR2(3 CHAR),
          G_OPERATION_PK NUMBER(10,0),
          ELEMENT_ID NUMBER(10,0),
          G_UI_ELEMENTS_PK NUMBER(10,0),
          LABEL VARCHAR2(40 CHAR),
          ELEMENT_TYPE VARCHAR2(30 CHAR),
          ATTRIBUTES CLOB,
          SN_CUSTOM_DATA_PK NUMBER(10,0),
          START_TIME TIMESTAMP,
          END_TIME TIMESTAMP,
          FormattedValue VARCHAR2(255 CHAR),
          DataType VARCHAR2(10 CHAR)
        )';
        dbms_output.put_line('Created STG_SN_CUSTOM_DATA_SUMMARY table');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('STG_SN_CUSTOM_DATA_SUMMARY table already exists');
      END;

      -- Create performance optimization indexes on existing tables

      -- Index for SN_CUSTOM_DATA to optimize finding latest revision
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX SN_CUSTOM_DATA004
          ON SN_CUSTOM_DATA(BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, SCREEN_NAME, REVISION DESC)';
        dbms_output.put_line('Created SN_CUSTOM_DATA004 index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('SN_CUSTOM_DATA004 index already exists');
      END;

      -- Index for G_UI_CUSTOM_RECORDS to optimize finding latest revision
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX G_UI_CUSTOM_RECORDS002
          ON G_UI_CUSTOM_RECORDS(MODULE_NAME, MODULE_FK, MODULE_REV DESC)';
        dbms_output.put_line('Created G_UI_CUSTOM_RECORDS002 index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('G_UI_CUSTOM_RECORDS002 index already exists');
      END;

      -- Index for OPERATION_TIME_LAPSE_DATA to optimize join in timeLapseCompletionDates CTE
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX OPERATION_TIME_LAPSE_DATA002
          ON OPERATION_TIME_LAPSE_DATA(OPERATION_CODE_COLLECTION_PK, DATA_SEGMENT_PK, STEP_ORDER, SUB_STEP_ORDER)';
        dbms_output.put_line('Created OPERATION_TIME_LAPSE_DATA002 index');
      EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('OPERATION_TIME_LAPSE_DATA002 index already exists');
      END;

      -- Clear any existing data from SN_CUSTOM_DATA_BATCH_CTRL to ensure clean state
      EXECUTE IMMEDIATE 'TRUNCATE TABLE SN_CUSTOM_DATA_BATCH_CTRL';

      -- Populate SN_CUSTOM_DATA_BATCH_CTRL with all work orders grouped into batches of 1000
      EXECUTE IMMEDIATE '
        INSERT INTO SN_CUSTOM_DATA_BATCH_CTRL
          (BUSINESS_UNIT, WORK_ORDER, BATCH_NUMBER)
        SELECT
          BUSINESS_UNIT,
          WORK_ORDER,
          CEIL(ROW_NUMBER() OVER (ORDER BY BUSINESS_UNIT, WORK_ORDER) / 1000) AS BATCH_NUMBER
        FROM (
          SELECT DISTINCT BUSINESS_UNIT, WORK_ORDER
          FROM G_WORK_ORDER_OPERATION_STEPS
        )';

      v_work_order_count := SQL%ROWCOUNT;

      DBMS_STATS.GATHER_TABLE_STATS(NULL, 'SN_CUSTOM_DATA_BATCH_CTRL', CASCADE => TRUE);
      EXECUTE IMMEDIATE '
        SELECT MAX(BATCH_NUMBER)
        FROM SN_CUSTOM_DATA_BATCH_CTRL'
      INTO v_batch_count;

      dbms_output.put_line('Populated ' || v_work_order_count || ' work orders into ' || v_batch_count || ' batches');

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      COMMIT;

    END;
  END IF;
END;
/
Exit;
