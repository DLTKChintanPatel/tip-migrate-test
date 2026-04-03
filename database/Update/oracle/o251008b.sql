/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/08/2025
   versions: 10.20
      issue: 2481414
       desc: Batch processing script to populate SN_CUSTOM_DATA_SUMMARY table
             Processes work orders in batches of 1000 with proper error handling and transaction control.
*/

DECLARE
  filename VARCHAR(10);
  res NUMBER;
  v_current_batch NUMBER;
  v_max_batch NUMBER;
  v_batch_start_time TIMESTAMP;
  v_error_message VARCHAR2(4000);
  v_has_pending NUMBER;
  v_total_batches_processed NUMBER := 0;
  v_total_batches_failed NUMBER := 0;
BEGIN
  filename := 'o251008b';
  res := update_begin_step(filename, '10.20');
  IF res = 1 THEN
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
      dbms_output.put_line(concat('execute ', filename));

      -- Check if prerequisite script o251008a.sql has completed successfully
      res := update_begin_step('o251008a', '10.20');
      IF res = 0 THEN
        BEGIN
          RAISE_APPLICATION_ERROR(-20002, 'Prerequisite script o251008a.sql has not been executed successfully.');
        END;
      END IF;

      -- Check if temporary tables exist, if not skip execution
      DECLARE
        v_table_count NUMBER;
      BEGIN
        SELECT COUNT(*) INTO v_table_count
        FROM user_tables
        WHERE table_name IN ('LATEST_OP_STEPS', 'STG_SN_CUSTOM_DATA_SUMMARY', 'SN_CUSTOM_DATA_BATCH_CTRL');

        IF v_table_count < 3 THEN
          dbms_output.put_line('Temporary tables not found. Skipping ' || filename || '. Run o251008a.sql to create tables.');
          GOTO end_processing;
        END IF;
      END;

      -- Get max batch number
      EXECUTE IMMEDIATE '
        SELECT NVL(MAX(BATCH_NUMBER), 0)
        FROM SN_CUSTOM_DATA_BATCH_CTRL'
      INTO v_max_batch;

      IF v_max_batch = 0 THEN
        dbms_output.put_line('No batches to process');
        GOTO end_processing;
      END IF;

      -- Loop through each batch
      FOR v_current_batch IN 1..v_max_batch LOOP

        -- Check if this batch exists (may have been deleted if already processed)
        EXECUTE IMMEDIATE '
          SELECT COUNT(*)
          FROM SN_CUSTOM_DATA_BATCH_CTRL
          WHERE BATCH_NUMBER = :batch_num'
        INTO v_has_pending
        USING v_current_batch;

        IF v_has_pending = 0 THEN
          CONTINUE;
        END IF;
        BEGIN
          v_batch_start_time := SYSTIMESTAMP;

          -- Truncate processing tables
          EXECUTE IMMEDIATE 'TRUNCATE TABLE LATEST_OP_STEPS';
          EXECUTE IMMEDIATE 'TRUNCATE TABLE STG_SN_CUSTOM_DATA_SUMMARY';

          -- Populate LATEST_OP_STEPS
          EXECUTE IMMEDIATE '
          INSERT INTO LATEST_OP_STEPS (BUSINESS_UNIT, STEP_ORDER, STEP_ORDER_SUB, G_OPERATION_HIST_PK, minStepSn)
          SELECT
            t.BUSINESS_UNIT,
            t.STEP_ORDER,
            t.STEP_ORDER_SUB,
            t.G_OPERATION_HIST_PK,
            t.minStepSn
          FROM (
            SELECT
              gws.BUSINESS_UNIT,
              gws.STEP_ORDER,
              gws.STEP_ORDER_SUB,
              gws.G_OPERATION_HIST_PK,
              MIN(gws.STEP_SN) OVER (
                PARTITION BY gws.BUSINESS_UNIT,
                             gws.WORK_ORDER,
                             gws.STEP_ORDER,
                             gws.STEP_ORDER_SUB
              ) AS minStepSn,
              ROW_NUMBER() OVER (
                PARTITION BY gws.BUSINESS_UNIT,
                             gws.WORK_ORDER,
                             gws.STEP_ORDER,
                             gws.STEP_ORDER_SUB
                ORDER BY gws.STEP_SN DESC
              ) AS rn
            FROM G_WORK_ORDER_OPERATION_STEPS gws
            INNER JOIN SN_CUSTOM_DATA_BATCH_CTRL scdbc
              ON scdbc.BUSINESS_UNIT = gws.BUSINESS_UNIT
              AND scdbc.WORK_ORDER = gws.WORK_ORDER
              AND scdbc.BATCH_NUMBER = :batch_num
          ) t
          WHERE t.rn = 1'
          USING v_current_batch;

          -- Gather statistics for optimizer
          DBMS_STATS.GATHER_TABLE_STATS(NULL, 'LATEST_OP_STEPS', CASCADE => TRUE);

          -- Populate STG_SN_CUSTOM_DATA_SUMMARY with latest revision data
          INSERT INTO STG_SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, STEP_ORDER, STEP_ORDER_SUB, BATCH_NUMBER,
                                           G_OPERATION_PK, ELEMENT_ID, G_UI_ELEMENTS_PK, LABEL, ELEMENT_TYPE, ATTRIBUTES,
                                           SN_CUSTOM_DATA_PK, START_TIME, END_TIME, FormattedValue, DataType)
          SELECT
            los.BUSINESS_UNIT,
            los.minStepSn AS SNSN,
            los.STEP_ORDER,
            los.STEP_ORDER_SUB,
            sbr.BATCH_NUMBER,
            oh.G_OPERATION_PK,
            ue.ELEMENT_ID,
            ue.G_UI_ELEMENTS_PK,
            ue.LABEL,
            ue.ELEMENT_TYPE,
            ue.ATTRIBUTES,
            scd.SN_CUSTOM_DATA_PK,
            scd.START_TIME,
            scd.END_TIME,
            CASE
              WHEN scd.TEXT_VALUE IS NOT NULL THEN scd.TEXT_VALUE
              WHEN scd.NUMBER_VALUE IS NOT NULL THEN TO_CHAR(scd.NUMBER_VALUE)
              WHEN scd.DATE_VALUE IS NOT NULL THEN
                CASE
                  WHEN TO_CHAR(scd.DATE_VALUE, 'HH24:MI:SS') = '00:00:00'
                  THEN TO_CHAR(scd.DATE_VALUE, 'YYYY-MM-DD')
                  ELSE TO_CHAR(scd.DATE_VALUE, 'YYYY-MM-DD HH24:MI:SS')
                END
              ELSE ''
            END AS FormattedValue,
            CASE
              WHEN ue.ELEMENT_TYPE = 'date' THEN 'date'
              WHEN ue.ELEMENT_TYPE = 'datetime' THEN 'datetime'
              WHEN ue.ELEMENT_TYPE = 'number' THEN 'number'
              WHEN ue.ELEMENT_TYPE = 'customDataCalculation' THEN 'number'
              WHEN ue.ELEMENT_TYPE = 'checkbox' THEN 'boolean'
              ELSE 'string'
            END AS DataType
          FROM LATEST_OP_STEPS los
          INNER JOIN G_OPERATION_HIST oh ON oh.G_OPERATION_HIST_PK = los.G_OPERATION_HIST_PK
          -- INNER JOIN LATERAL to find latest G_UI_CUSTOM_RECORDS revision (only process ops with custom records)
          INNER JOIN LATERAL (
            SELECT ucr.G_UI_CUSTOM_RECORDS_PK
            FROM G_UI_CUSTOM_RECORDS ucr
            WHERE ucr.MODULE_NAME = 'SN'
              AND ucr.MODULE_FK = oh.G_OPERATION_PK
              AND ucr.MODULE_REV <= oh.REVISION
            ORDER BY ucr.MODULE_REV DESC, ucr.REVISION DESC
            FETCH FIRST 1 ROWS ONLY
          ) ucr ON 1=1
          INNER JOIN G_UI_RECORDS_TO_ELEMENTS rte ON rte.G_UI_CUSTOM_RECORDS_PK = ucr.G_UI_CUSTOM_RECORDS_PK
          INNER JOIN G_UI_ELEMENTS ue ON ue.ELEMENT_ID = rte.G_UI_ELEMENTS_PK
            AND ue.REVISION = rte.G_UI_ELEMENTS_REVISION
            AND ue.DATA_CAPTURE_LEVEL = 'O'
            AND ue.ELEMENT_TYPE NOT IN ('sectionHeader', 'textarea', 'attachmentbarWithTextarea', 'spcDataEntry')
          LEFT JOIN SFE_BATCH_RECORDS sbr ON sbr.SNSN = los.minStepSn
            AND sbr.BUSINESS_UNIT = los.BUSINESS_UNIT
          -- LEFT JOIN LATERAL to find latest SN_CUSTOM_DATA revision (may not have data values yet)
          LEFT JOIN LATERAL (
            SELECT scd.SN_CUSTOM_DATA_PK, scd.START_TIME, scd.END_TIME,
                   scd.TEXT_VALUE, scd.NUMBER_VALUE, scd.DATE_VALUE
            FROM SN_CUSTOM_DATA scd
            WHERE scd.BUSINESS_UNIT = los.BUSINESS_UNIT
              AND scd.SNSN = los.minStepSn
              AND scd.BATCH_NUMBER = sbr.BATCH_NUMBER
              AND scd.ELEMENT_ID = ue.ELEMENT_ID
              AND scd.SCREEN_NAME = 'shopData'
            ORDER BY scd.REVISION DESC
            FETCH FIRST 1 ROWS ONLY
          ) scd ON 1=1;

          -- Gather statistics for optimizer
          DBMS_STATS.GATHER_TABLE_STATS(NULL, 'STG_SN_CUSTOM_DATA_SUMMARY', CASCADE => TRUE);

          -- Delete existing records for this batch's work orders
          DELETE FROM SN_CUSTOM_DATA_SUMMARY
          WHERE (BUSINESS_UNIT, SNSN) IN (
            SELECT los.BUSINESS_UNIT, los.minStepSn
            FROM LATEST_OP_STEPS los
          );

          -- Insert regular elements (non-recordAsset, non-timeControlled, non-timeLapseEvent)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            TO_CHAR(stg_cds.ELEMENT_ID) AS ELEMENT_ID,
            stg_cds.LABEL AS DISPLAY_NAME,
            stg_cds.FormattedValue AS ELEMENT_VALUE,
            stg_cds.DataType AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE NOT IN ('recordAsset', 'timeControlled', 'timeLapseEvent');

          -- Insert recordAsset elements (undefined type only - simplified)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            TO_CHAR(stg_cds.ELEMENT_ID) AS ELEMENT_ID,
            stg_cds.LABEL AS DISPLAY_NAME,
            stg_cds.FormattedValue AS ELEMENT_VALUE,
            'string' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE = 'recordAsset'
            AND NVL(JSON_VALUE(stg_cds.ATTRIBUTES, '$.assetInputType'), 'undefined') = 'undefined';

          -- Insert recordAsset grouped elements (assetNumber/assetFamily)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          WITH recordAssetGroupsRaw AS (
            SELECT
              stg_cds.BUSINESS_UNIT,
              stg_cds.SNSN,
              stg_cds.BATCH_NUMBER,
              stg_cds.ELEMENT_ID,
              jt.groupName,
              NVL(sacd.ASSET_VALUE, '') AS ASSET_VALUE,
              JSON_VALUE(stg_cds.ATTRIBUTES, '$.assetInputType') AS ASSET_INPUT_TYPE,
              ROW_NUMBER() OVER (
                PARTITION BY stg_cds.BUSINESS_UNIT, stg_cds.SNSN, stg_cds.BATCH_NUMBER, stg_cds.ELEMENT_ID, jt.groupName
                ORDER BY CASE WHEN sacd.ASSET_VALUE IS NOT NULL THEN 0 ELSE 1 END
              ) AS rn
            FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
            CROSS JOIN JSON_TABLE(
              stg_cds.ATTRIBUTES, '$.recordAssetGroupsGrid[*]'
              COLUMNS (
                groupNo NUMBER PATH '$.groupNo',
                groupName VARCHAR2(45) PATH '$.groupName'
              )
            ) jt
            LEFT JOIN SN_ASSET_CUSTOM_DATA sacd
              ON sacd.SN_CUSTOM_DATA_PK = stg_cds.SN_CUSTOM_DATA_PK
              AND sacd.GROUP_NO = jt.groupNo
            WHERE stg_cds.ELEMENT_TYPE = 'recordAsset'
              AND JSON_VALUE(stg_cds.ATTRIBUTES, '$.assetInputType') IN ('assetNumber', 'assetFamily')
              AND stg_cds.ATTRIBUTES IS JSON
          )
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            BUSINESS_UNIT,
            SNSN,
            BATCH_NUMBER,
            TO_CHAR(ELEMENT_ID) || '_' || REPLACE(groupName, ' ', '_') AS ELEMENT_ID,
            CASE
              WHEN ASSET_INPUT_TYPE = 'assetNumber' THEN
                'Record Asset Number "' || groupName || '" When Used'
              WHEN ASSET_INPUT_TYPE = 'assetFamily' THEN
                'Record Asset From Asset Family "' || groupName || '" When Used'
            END AS DISPLAY_NAME,
            ASSET_VALUE AS ELEMENT_VALUE,
            'string' AS DATA_TYPE
          FROM recordAssetGroupsRaw
          WHERE rn = 1;

          -- Insert timeControlled timeDuration
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'timeDuration' AS ELEMENT_ID,
            'Time Duration' AS DISPLAY_NAME,
            stg_cds.LABEL AS ELEMENT_VALUE,
            'string' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE = 'timeControlled';

          -- Insert timeControlled startTime
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'startTime' AS ELEMENT_ID,
            'Start Time' AS DISPLAY_NAME,
            CASE
              WHEN stg_cds.START_TIME IS NOT NULL THEN TO_CHAR(stg_cds.START_TIME, 'YYYY-MM-DD HH24:MI:SS')
              ELSE ''
            END AS ELEMENT_VALUE,
            'datetime' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE = 'timeControlled';

          -- Insert timeControlled endTime
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'endTime' AS ELEMENT_ID,
            'End Time' AS DISPLAY_NAME,
            CASE
              WHEN stg_cds.END_TIME IS NOT NULL THEN TO_CHAR(stg_cds.END_TIME, 'YYYY-MM-DD HH24:MI:SS')
              ELSE ''
            END AS ELEMENT_VALUE,
            'datetime' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE = 'timeControlled';

          -- Insert timeControlled duration
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'duration' AS ELEMENT_ID,
            'Duration' AS DISPLAY_NAME,
            NVL(JSON_VALUE(stg_cds.ATTRIBUTES, '$.duration'), '') AS ELEMENT_VALUE,
            'number' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          WHERE stg_cds.ELEMENT_TYPE = 'timeControlled'
            AND stg_cds.ATTRIBUTES IS JSON;

          -- Insert timeLapseEvent timeLapseWarning
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          WITH timeLapseCompletionDatesRaw AS (
            SELECT
              stg_cds.BUSINESS_UNIT,
              ue.ELEMENT_ID,
              otlbr.SNSN,
              otlbr.BATCH_NUMBER,
              stg_cds.FormattedValue AS COMPLETION_DATE,
              ROW_NUMBER() OVER (
                PARTITION BY stg_cds.BUSINESS_UNIT, otlbr.SNSN, otlbr.BATCH_NUMBER, ue.ELEMENT_ID
                ORDER BY stg_cds.SN_CUSTOM_DATA_PK DESC
              ) AS rn
            FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
            INNER JOIN OPERATION_TIME_LAPSE_DATA otld
              ON otld.OPERATION_CODE_COLLECTION_PK = stg_cds.G_OPERATION_PK
              AND otld.DATA_SEGMENT_PK = stg_cds.G_UI_ELEMENTS_PK
              AND otld.STEP_ORDER = stg_cds.STEP_ORDER
              AND otld.SUB_STEP_ORDER = stg_cds.STEP_ORDER_SUB
            INNER JOIN OP_TIME_LAPSE_BATCH_REL otlbr
              ON otlbr.OPERATION_TIME_LAPSE_DATA_PK = otld.OPERATION_TIME_LAPSE_DATA_PK
              AND otlbr.SNSN = stg_cds.SNSN
              AND otlbr.OP_COLLECTION_BATCH_NUMBER = stg_cds.BATCH_NUMBER
            INNER JOIN G_UI_ELEMENTS ue
              ON ue.G_UI_ELEMENTS_PK = otld.G_UI_ELEMENT_PK
            WHERE stg_cds.ELEMENT_TYPE = 'datetime'
          ),
          timeLapseCompletionDates AS (
            SELECT BUSINESS_UNIT, ELEMENT_ID, SNSN, BATCH_NUMBER, COMPLETION_DATE
            FROM timeLapseCompletionDatesRaw
            WHERE rn = 1
          )
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'timeLapseWarning' AS ELEMENT_ID,
            'Time Lapse Warning' AS DISPLAY_NAME,
            CASE
              WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.warnMinutes IS NOT NULL THEN
                TO_CHAR(TO_TIMESTAMP(tlcd.COMPLETION_DATE, 'YYYY-MM-DD HH24:MI:SS') + NUMTODSINTERVAL(TO_NUMBER(jt.warnMinutes), 'MINUTE'), 'YYYY-MM-DD HH24:MI:SS')
              ELSE ''
            END AS ELEMENT_VALUE,
            'datetime' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          LEFT JOIN timeLapseCompletionDates tlcd
            ON tlcd.BUSINESS_UNIT = stg_cds.BUSINESS_UNIT
            AND tlcd.SNSN = stg_cds.SNSN
            AND tlcd.BATCH_NUMBER = stg_cds.BATCH_NUMBER
            AND tlcd.ELEMENT_ID = stg_cds.ELEMENT_ID
          LEFT JOIN LATERAL (
            SELECT warnMinutes
            FROM JSON_TABLE(
              stg_cds.ATTRIBUTES, '$[*]'
              COLUMNS (
                elementId NUMBER PATH '$.elementId',
                warnMinutes VARCHAR2(50) PATH '$.warnMinutes'
              )
            ) jt_inner
            WHERE jt_inner.elementId = stg_cds.ELEMENT_ID
            FETCH FIRST 1 ROWS ONLY
          ) jt ON 1=1
          WHERE stg_cds.ELEMENT_TYPE = 'timeLapseEvent'
            AND stg_cds.ATTRIBUTES IS JSON;

          -- Insert timeLapseEvent timeLapseExpirationDate
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (SN_CUSTOM_DATA_SUMMARY_PK, BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          WITH timeLapseCompletionDatesRaw AS (
            SELECT
              stg_cds.BUSINESS_UNIT,
              ue.ELEMENT_ID,
              otlbr.SNSN,
              otlbr.BATCH_NUMBER,
              stg_cds.FormattedValue AS COMPLETION_DATE,
              ROW_NUMBER() OVER (
                PARTITION BY stg_cds.BUSINESS_UNIT, otlbr.SNSN, otlbr.BATCH_NUMBER, ue.ELEMENT_ID
                ORDER BY stg_cds.SN_CUSTOM_DATA_PK DESC
              ) AS rn
            FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
            INNER JOIN OPERATION_TIME_LAPSE_DATA otld
              ON otld.OPERATION_CODE_COLLECTION_PK = stg_cds.G_OPERATION_PK
              AND otld.DATA_SEGMENT_PK = stg_cds.G_UI_ELEMENTS_PK
              AND otld.STEP_ORDER = stg_cds.STEP_ORDER
              AND otld.SUB_STEP_ORDER = stg_cds.STEP_ORDER_SUB
            INNER JOIN OP_TIME_LAPSE_BATCH_REL otlbr
              ON otlbr.OPERATION_TIME_LAPSE_DATA_PK = otld.OPERATION_TIME_LAPSE_DATA_PK
              AND otlbr.SNSN = stg_cds.SNSN
              AND otlbr.OP_COLLECTION_BATCH_NUMBER = stg_cds.BATCH_NUMBER
            INNER JOIN G_UI_ELEMENTS ue
              ON ue.G_UI_ELEMENTS_PK = otld.G_UI_ELEMENT_PK
            WHERE stg_cds.ELEMENT_TYPE = 'datetime'
          ),
          timeLapseCompletionDates AS (
            SELECT BUSINESS_UNIT, ELEMENT_ID, SNSN, BATCH_NUMBER, COMPLETION_DATE
            FROM timeLapseCompletionDatesRaw
            WHERE rn = 1
          )
          SELECT
            SN_CUSTOM_DATA_SUMMARY_SEQ.NEXTVAL,
            stg_cds.BUSINESS_UNIT,
            stg_cds.SNSN,
            stg_cds.BATCH_NUMBER,
            'timeLapseExpirationDate' AS ELEMENT_ID,
            'Time Lapse Expiration Date' AS DISPLAY_NAME,
            CASE
              WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.maxDuration IS NOT NULL THEN
                TO_CHAR(TO_TIMESTAMP(tlcd.COMPLETION_DATE, 'YYYY-MM-DD HH24:MI:SS') + NUMTODSINTERVAL(TO_NUMBER(jt.maxDuration), 'MINUTE'), 'YYYY-MM-DD HH24:MI:SS')
              ELSE ''
            END AS ELEMENT_VALUE,
            'datetime' AS DATA_TYPE
          FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
          LEFT JOIN timeLapseCompletionDates tlcd
            ON tlcd.BUSINESS_UNIT = stg_cds.BUSINESS_UNIT
            AND tlcd.SNSN = stg_cds.SNSN
            AND tlcd.BATCH_NUMBER = stg_cds.BATCH_NUMBER
            AND tlcd.ELEMENT_ID = stg_cds.ELEMENT_ID
          LEFT JOIN LATERAL (
            SELECT maxDuration
            FROM JSON_TABLE(
              stg_cds.ATTRIBUTES, '$[*]'
              COLUMNS (
                elementId NUMBER PATH '$.elementId',
                maxDuration VARCHAR2(50) PATH '$.maxDuration'
              )
            ) jt_inner
            WHERE jt_inner.elementId = stg_cds.ELEMENT_ID
            FETCH FIRST 1 ROWS ONLY
          ) jt ON 1=1
          WHERE stg_cds.ELEMENT_TYPE = 'timeLapseEvent'
            AND stg_cds.ATTRIBUTES IS JSON;

          -- Delete successfully processed batch from control table
          EXECUTE IMMEDIATE '
            DELETE FROM SN_CUSTOM_DATA_BATCH_CTRL
            WHERE BATCH_NUMBER = :batch_num'
          USING v_current_batch;

          -- Commit batch
          COMMIT;

          v_total_batches_processed := v_total_batches_processed + 1;
          dbms_output.put_line('  [OK] Batch ' || v_current_batch || ' completed successfully | Time: ' ||
                              ROUND(EXTRACT(SECOND FROM (SYSTIMESTAMP - v_batch_start_time)) +
                                    EXTRACT(MINUTE FROM (SYSTIMESTAMP - v_batch_start_time)) * 60, 2) || 's');

        EXCEPTION
          WHEN OTHERS THEN
            -- Rollback batch on error
            ROLLBACK;

            v_error_message := SUBSTR(SQLERRM, 1, 200);

            -- Update ERROR_MESSAGE for failed batch
            EXECUTE IMMEDIATE '
              UPDATE SN_CUSTOM_DATA_BATCH_CTRL
              SET ERROR_MESSAGE = :err_msg
              WHERE BATCH_NUMBER = :batch_num'
            USING v_error_message, v_current_batch;
            COMMIT;

            v_total_batches_failed := v_total_batches_failed + 1;
            dbms_output.put_line('  [FAIL] Batch ' || v_current_batch || ' FAILED: ' || v_error_message);

            -- Continue to next batch (don't abort entire process)
        END;

      END LOOP;

      dbms_output.put_line('Total batches processed: ' || v_total_batches_processed);
      dbms_output.put_line('Total batches failed: ' || v_total_batches_failed);

      <<end_processing>>
      IF v_total_batches_failed > 0 THEN
        dbms_output.put_line('Check SN_CUSTOM_DATA_BATCH_CTRL for failed batches');
        RAISE_APPLICATION_ERROR(-20001, 'Batch processing incomplete: ' || v_total_batches_failed || ' batches failed');
      ELSE
        -- Truncate temporary tables (keep tables in schema so this script compiles on re-runs)
        DECLARE
          v_table_exists NUMBER;
        BEGIN
          SELECT COUNT(*) INTO v_table_exists FROM user_tables WHERE table_name = 'SN_CUSTOM_DATA_BATCH_CTRL';
          IF v_table_exists > 0 THEN
            EXECUTE IMMEDIATE 'TRUNCATE TABLE SN_CUSTOM_DATA_BATCH_CTRL';
            dbms_output.put_line('Truncated SN_CUSTOM_DATA_BATCH_CTRL table');
          END IF;
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not truncate SN_CUSTOM_DATA_BATCH_CTRL table - ' || SQLERRM);
        END;

        DECLARE
          v_table_exists NUMBER;
        BEGIN
          SELECT COUNT(*) INTO v_table_exists FROM user_tables WHERE table_name = 'LATEST_OP_STEPS';
          IF v_table_exists > 0 THEN
            EXECUTE IMMEDIATE 'TRUNCATE TABLE LATEST_OP_STEPS';
            dbms_output.put_line('Truncated LATEST_OP_STEPS table');
          END IF;
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not truncate LATEST_OP_STEPS table - ' || SQLERRM);
        END;

        DECLARE
          v_table_exists NUMBER;
        BEGIN
          SELECT COUNT(*) INTO v_table_exists FROM user_tables WHERE table_name = 'STG_SN_CUSTOM_DATA_SUMMARY';
          IF v_table_exists > 0 THEN
            EXECUTE IMMEDIATE 'TRUNCATE TABLE STG_SN_CUSTOM_DATA_SUMMARY';
            dbms_output.put_line('Truncated STG_SN_CUSTOM_DATA_SUMMARY table');
          END IF;
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not truncate STG_SN_CUSTOM_DATA_SUMMARY table - ' || SQLERRM);
        END;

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
Exit;
