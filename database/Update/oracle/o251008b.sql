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

      -- Get max batch number
      SELECT NVL(MAX(BATCH_NUMBER), 0) INTO v_max_batch
      FROM SN_CUSTOM_DATA_BATCH_CTRL;

      IF v_max_batch = 0 THEN
        dbms_output.put_line('No batches to process');
        GOTO end_processing;
      END IF;

      -- Loop through each batch
      FOR v_current_batch IN 1..v_max_batch LOOP

        -- Check if this batch exists (may have been deleted if already processed)
        SELECT COUNT(*) INTO v_has_pending
        FROM SN_CUSTOM_DATA_BATCH_CTRL
        WHERE BATCH_NUMBER = v_current_batch;

        IF v_has_pending = 0 THEN
          CONTINUE;
        END IF;
        BEGIN
          v_batch_start_time := SYSTIMESTAMP;

          -- Truncate temporary tables
          EXECUTE IMMEDIATE 'TRUNCATE TABLE TEMP_MAX_STEP_RECORDS';
          EXECUTE IMMEDIATE 'TRUNCATE TABLE TEMP_FILTERED_DATA';

          -- Populate TEMP_MAX_STEP_RECORDS
          INSERT INTO TEMP_MAX_STEP_RECORDS (BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, G_OPERATION_HIST_PK, minStepSn)
          SELECT
            t.BUSINESS_UNIT,
            t.WORK_ORDER,
            t.STEP_ORDER,
            t.STEP_ORDER_SUB,
            t.G_OPERATION_HIST_PK,
            t.minStepSn
          FROM (
            SELECT
              gws.BUSINESS_UNIT,
              gws.WORK_ORDER,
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
              AND scdbc.BATCH_NUMBER = v_current_batch
          ) t
          WHERE t.rn = 1;

          -- Gather statistics for optimizer
          DBMS_STATS.GATHER_TABLE_STATS(NULL, 'TEMP_MAX_STEP_RECORDS', CASCADE => TRUE);

          -- Populate TEMP_FILTERED_DATA with latest revision data
          INSERT INTO TEMP_FILTERED_DATA (BUSINESS_UNIT, SNSN, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, BATCH_NUMBER,
                                           G_OPERATION_PK, ELEMENT_ID, G_UI_ELEMENTS_PK, LABEL, ELEMENT_TYPE, ATTRIBUTES,
                                           SN_CUSTOM_DATA_PK, START_TIME, END_TIME, FormattedValue, DataType)
          SELECT
            msr.BUSINESS_UNIT,
            msr.minStepSn AS SNSN,
            msr.WORK_ORDER,
            msr.STEP_ORDER,
            msr.STEP_ORDER_SUB,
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
              ELSE 'string'
            END AS DataType
          FROM temp_max_step_records msr
          INNER JOIN G_OPERATION_HIST oh ON oh.G_OPERATION_HIST_PK = msr.G_OPERATION_HIST_PK
          INNER JOIN G_UI_CUSTOM_RECORDS ucr
            ON ucr.MODULE_NAME = 'SN'
            AND ucr.MODULE_FK = oh.G_OPERATION_PK
            AND ucr.MODULE_REV <= oh.REVISION
          -- Anti-join to find latest G_UI_CUSTOM_RECORDS revision (ucr2 IS NULL means ucr is the latest)
          LEFT JOIN G_UI_CUSTOM_RECORDS ucr2
            ON ucr2.MODULE_NAME = 'SN'
            AND ucr2.MODULE_FK = oh.G_OPERATION_PK
            AND ucr2.MODULE_REV <= oh.REVISION
            AND ucr2.MODULE_REV > ucr.MODULE_REV
          INNER JOIN G_UI_RECORDS_TO_ELEMENTS rte ON rte.G_UI_CUSTOM_RECORDS_PK = ucr.G_UI_CUSTOM_RECORDS_PK
          INNER JOIN G_UI_ELEMENTS ue ON ue.ELEMENT_ID = rte.G_UI_ELEMENTS_PK
            AND ue.REVISION = rte.G_UI_ELEMENTS_REVISION
            AND ue.DATA_CAPTURE_LEVEL = 'O'
            AND ue.ELEMENT_TYPE NOT IN ('sectionHeader', 'textarea', 'attachmentbarWithTextarea', 'spcDataEntry')
          LEFT JOIN SFE_BATCH_RECORDS sbr ON sbr.SNSN = msr.minStepSn
            AND sbr.BUSINESS_UNIT = msr.BUSINESS_UNIT
          LEFT JOIN SN_CUSTOM_DATA scd ON scd.BUSINESS_UNIT = msr.BUSINESS_UNIT
            AND scd.SNSN = msr.minStepSn
            AND scd.BATCH_NUMBER = sbr.BATCH_NUMBER
            AND scd.ELEMENT_ID = ue.ELEMENT_ID
            AND scd.SCREEN_NAME = 'shopData'
          -- Anti-join to find latest SN_CUSTOM_DATA revision (scd2 IS NULL means scd is the latest)
          LEFT JOIN SN_CUSTOM_DATA scd2 ON scd2.BUSINESS_UNIT = msr.BUSINESS_UNIT
            AND scd2.SNSN = msr.minStepSn
            AND scd2.BATCH_NUMBER = sbr.BATCH_NUMBER
            AND scd2.ELEMENT_ID = ue.ELEMENT_ID
            AND scd2.SCREEN_NAME = 'shopData'
            AND scd2.REVISION > scd.REVISION
          WHERE ucr2.MODULE_REV IS NULL
            AND scd2.REVISION IS NULL;

          -- Gather statistics for optimizer
          DBMS_STATS.GATHER_TABLE_STATS(NULL, 'TEMP_FILTERED_DATA', CASCADE => TRUE);

          -- Delete existing records for this batch's work orders
          DELETE FROM SN_CUSTOM_DATA_SUMMARY
          WHERE (BUSINESS_UNIT, SNSN) IN (
            SELECT DISTINCT tmsr.BUSINESS_UNIT, tmsr.minStepSn
            FROM TEMP_MAX_STEP_RECORDS tmsr
          );

          -- Insert regular elements (non-recordAsset, non-timeControlled, non-timeLapseEvent)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT DISTINCT
            fd.BUSINESS_UNIT,
            fd.SNSN,
            fd.BATCH_NUMBER,
            TO_CHAR(fd.ELEMENT_ID) AS ELEMENT_ID,
            fd.LABEL AS DISPLAY_NAME,
            fd.FormattedValue AS ELEMENT_VALUE,
            fd.DataType AS DATA_TYPE
          FROM TEMP_FILTERED_DATA fd
          WHERE fd.ELEMENT_TYPE NOT IN ('recordAsset', 'timeControlled', 'timeLapseEvent');

          -- Insert recordAsset elements (undefined type only - simplified)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT DISTINCT
            fd.BUSINESS_UNIT,
            fd.SNSN,
            fd.BATCH_NUMBER,
            TO_CHAR(fd.ELEMENT_ID) AS ELEMENT_ID,
            fd.LABEL AS DISPLAY_NAME,
            fd.FormattedValue AS ELEMENT_VALUE,
            'string' AS DATA_TYPE
          FROM TEMP_FILTERED_DATA fd
          WHERE fd.ELEMENT_TYPE = 'recordAsset'
            AND NVL(JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType'), 'undefined') = 'undefined';

          -- Insert recordAsset grouped elements (assetNumber/assetFamily)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          WITH recordAssetGroupsRaw AS (
            SELECT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              fd.ELEMENT_ID,
              jt.groupName,
              NVL(sacd.ASSET_VALUE, '') AS ASSET_VALUE,
              JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType') AS ASSET_INPUT_TYPE,
              ROW_NUMBER() OVER (
                PARTITION BY fd.BUSINESS_UNIT, fd.SNSN, fd.BATCH_NUMBER, fd.ELEMENT_ID, jt.groupName
                ORDER BY CASE WHEN sacd.ASSET_VALUE IS NOT NULL THEN 0 ELSE 1 END
              ) AS rn
            FROM TEMP_FILTERED_DATA fd
            CROSS JOIN JSON_TABLE(
              fd.ATTRIBUTES, '$.recordAssetGroupsGrid[*]'
              COLUMNS (
                groupNo NUMBER PATH '$.groupNo',
                groupName VARCHAR2(45) PATH '$.groupName'
              )
            ) jt
            LEFT JOIN SN_ASSET_CUSTOM_DATA sacd
              ON sacd.SN_CUSTOM_DATA_PK = fd.SN_CUSTOM_DATA_PK
              AND sacd.GROUP_NO = jt.groupNo
            WHERE fd.ELEMENT_TYPE = 'recordAsset'
              AND JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType') IN ('assetNumber', 'assetFamily')
              AND fd.ATTRIBUTES IS JSON
          )
          SELECT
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

          -- Insert timeControlled elements (4 rows per element: timeDuration, startTime, endTime, duration)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          SELECT * FROM (
            -- timeDuration
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'timeDuration' AS ELEMENT_ID,
              'Time Duration' AS DISPLAY_NAME,
              fd.LABEL AS ELEMENT_VALUE,
              'string' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            WHERE fd.ELEMENT_TYPE = 'timeControlled'

            UNION ALL

            -- startTime
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'startTime' AS ELEMENT_ID,
              'Start Time' AS DISPLAY_NAME,
              CASE
                WHEN fd.START_TIME IS NOT NULL THEN TO_CHAR(fd.START_TIME, 'YYYY-MM-DD HH24:MI:SS')
                ELSE ''
              END AS ELEMENT_VALUE,
              'datetime' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            WHERE fd.ELEMENT_TYPE = 'timeControlled'

            UNION ALL

            -- endTime
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'endTime' AS ELEMENT_ID,
              'End Time' AS DISPLAY_NAME,
              CASE
                WHEN fd.END_TIME IS NOT NULL THEN TO_CHAR(fd.END_TIME, 'YYYY-MM-DD HH24:MI:SS')
                ELSE ''
              END AS ELEMENT_VALUE,
              'datetime' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            WHERE fd.ELEMENT_TYPE = 'timeControlled'

            UNION ALL

            -- duration
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'duration' AS ELEMENT_ID,
              'Duration' AS DISPLAY_NAME,
              NVL(JSON_VALUE(fd.ATTRIBUTES, '$.duration'), '') AS ELEMENT_VALUE,
              'number' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            WHERE fd.ELEMENT_TYPE = 'timeControlled'
              AND fd.ATTRIBUTES IS JSON
          );

          -- Insert timeLapseEvent elements (2 rows per element: timeLapseWarning, timeLapseExpirationDate)
          INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
          WITH timeLapseCompletionDates AS (
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              ue.ELEMENT_ID,
              otlbr.SNSN,
              otlbr.BATCH_NUMBER,
              fd.FormattedValue AS COMPLETION_DATE
            FROM TEMP_FILTERED_DATA fd
            INNER JOIN OPERATION_TIME_LAPSE_DATA otld
              ON otld.OPERATION_CODE_COLLECTION_PK = fd.G_OPERATION_PK
              AND otld.DATA_SEGMENT_PK = fd.G_UI_ELEMENTS_PK
              AND otld.STEP_ORDER = fd.STEP_ORDER
              AND otld.SUB_STEP_ORDER = fd.STEP_ORDER_SUB
            INNER JOIN OP_TIME_LAPSE_BATCH_REL otlbr
              ON otlbr.OPERATION_TIME_LAPSE_DATA_PK = otld.OPERATION_TIME_LAPSE_DATA_PK
              AND otlbr.OP_COLLECTION_BATCH_NUMBER = fd.BATCH_NUMBER
            INNER JOIN G_WORK_ORDER_OPERATION_STEPS gwoos
              ON gwoos.STEP_SN = otlbr.SNSN
              AND gwoos.BUSINESS_UNIT = fd.BUSINESS_UNIT
              AND gwoos.WORK_ORDER = fd.WORK_ORDER
            INNER JOIN G_UI_ELEMENTS ue
              ON ue.G_UI_ELEMENTS_PK = otld.G_UI_ELEMENT_PK
            WHERE fd.ELEMENT_TYPE = 'datetime'
          )
          SELECT * FROM (
            -- timeLapseWarning
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'timeLapseWarning' AS ELEMENT_ID,
              'Time Lapse Warning' AS DISPLAY_NAME,
              CASE
                WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.warnMinutes IS NOT NULL THEN
                  TO_CHAR(TO_TIMESTAMP(tlcd.COMPLETION_DATE, 'YYYY-MM-DD HH24:MI:SS') + NUMTODSINTERVAL(TO_NUMBER(jt.warnMinutes), 'MINUTE'), 'YYYY-MM-DD HH24:MI:SS')
                ELSE ''
              END AS ELEMENT_VALUE,
              'datetime' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            LEFT JOIN timeLapseCompletionDates tlcd
              ON tlcd.BUSINESS_UNIT = fd.BUSINESS_UNIT
              AND tlcd.SNSN = fd.SNSN
              AND tlcd.BATCH_NUMBER = fd.BATCH_NUMBER
              AND tlcd.ELEMENT_ID = fd.ELEMENT_ID
            LEFT JOIN LATERAL (
              SELECT warnMinutes
              FROM JSON_TABLE(
                fd.ATTRIBUTES, '$[*]'
                COLUMNS (
                  elementId NUMBER PATH '$.elementId',
                  warnMinutes VARCHAR2(50) PATH '$.warnMinutes'
                )
              ) jt_inner
              WHERE jt_inner.elementId = fd.ELEMENT_ID
            ) jt ON 1=1
            WHERE fd.ELEMENT_TYPE = 'timeLapseEvent'
              AND fd.ATTRIBUTES IS JSON

            UNION ALL

            -- timeLapseExpirationDate
            SELECT DISTINCT
              fd.BUSINESS_UNIT,
              fd.SNSN,
              fd.BATCH_NUMBER,
              'timeLapseExpirationDate' AS ELEMENT_ID,
              'Time Lapse Expiration Date' AS DISPLAY_NAME,
              CASE
                WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.maxDuration IS NOT NULL THEN
                  TO_CHAR(TO_TIMESTAMP(tlcd.COMPLETION_DATE, 'YYYY-MM-DD HH24:MI:SS') + NUMTODSINTERVAL(TO_NUMBER(jt.maxDuration), 'MINUTE'), 'YYYY-MM-DD HH24:MI:SS')
                ELSE ''
              END AS ELEMENT_VALUE,
              'datetime' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            LEFT JOIN timeLapseCompletionDates tlcd
              ON tlcd.BUSINESS_UNIT = fd.BUSINESS_UNIT
              AND tlcd.SNSN = fd.SNSN
              AND tlcd.BATCH_NUMBER = fd.BATCH_NUMBER
              AND tlcd.ELEMENT_ID = fd.ELEMENT_ID
            LEFT JOIN LATERAL (
              SELECT maxDuration
              FROM JSON_TABLE(
                fd.ATTRIBUTES, '$[*]'
                COLUMNS (
                  elementId NUMBER PATH '$.elementId',
                  maxDuration VARCHAR2(50) PATH '$.maxDuration'
                )
              ) jt_inner
              WHERE jt_inner.elementId = fd.ELEMENT_ID
            ) jt ON 1=1
            WHERE fd.ELEMENT_TYPE = 'timeLapseEvent'
              AND fd.ATTRIBUTES IS JSON
          );

          -- Delete successfully processed batch from control table
          DELETE FROM SN_CUSTOM_DATA_BATCH_CTRL
          WHERE BATCH_NUMBER = v_current_batch;

          -- Commit batch
          COMMIT;

          v_total_batches_processed := v_total_batches_processed + 1;
          dbms_output.put_line('  ✓ Batch ' || v_current_batch || ' completed successfully | Time: ' ||
                              ROUND(EXTRACT(SECOND FROM (SYSTIMESTAMP - v_batch_start_time)) +
                                    EXTRACT(MINUTE FROM (SYSTIMESTAMP - v_batch_start_time)) * 60, 2) || 's');

        EXCEPTION
          WHEN OTHERS THEN
            -- Rollback batch on error
            ROLLBACK;

            v_error_message := SUBSTR(SQLERRM, 1, 200);

            -- Update ERROR_MESSAGE for failed batch
            UPDATE SN_CUSTOM_DATA_BATCH_CTRL
            SET ERROR_MESSAGE = v_error_message
            WHERE BATCH_NUMBER = v_current_batch;
            COMMIT;

            v_total_batches_failed := v_total_batches_failed + 1;
            dbms_output.put_line('  ✗ Batch ' || v_current_batch || ' FAILED: ' || v_error_message);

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
        BEGIN
          EXECUTE IMMEDIATE 'DROP TABLE SN_CUSTOM_DATA_BATCH_CTRL';
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not drop SN_CUSTOM_DATA_BATCH_CTRL table - ' || SQLERRM);
        END;

        BEGIN
          EXECUTE IMMEDIATE 'DROP TABLE TEMP_MAX_STEP_RECORDS';
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not drop TEMP_MAX_STEP_RECORDS table - ' || SQLERRM);
        END;

        BEGIN
          EXECUTE IMMEDIATE 'DROP TABLE TEMP_FILTERED_DATA';
        EXCEPTION
          WHEN OTHERS THEN
            dbms_output.put_line('  Warning: Could not drop TEMP_FILTERED_DATA table - ' || SQLERRM);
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
