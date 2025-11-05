/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/08/2025
   versions: 10.20
      issue: 2481414
       desc: Batch processing script to populate SN_CUSTOM_DATA_SUMMARY table
             Processes work orders in batches of 1000 with proper error handling and transaction control.
*/


DECLARE @filename VARCHAR(10)
DECLARE @res INT
SELECT @filename = 'm251008b'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename
    RETURN
END
ELSE
BEGIN
    PRINT 'execute ' + @filename

    DECLARE @current_batch INT = 1
    DECLARE @max_batch INT
    DECLARE @batch_start_time DATETIME2
    DECLARE @batch_end_time DATETIME2
    DECLARE @error_message NVARCHAR(4000)
    DECLARE @total_batches_processed INT = 0
    DECLARE @total_batches_failed INT = 0

    -- Get max batch number
    SELECT @max_batch = MAX(BATCH_NUMBER)
    FROM SN_CUSTOM_DATA_BATCH_CTRL;

    IF @max_batch IS NULL OR @max_batch = 0
    BEGIN
        PRINT 'No batches to process';
        GOTO end_processing;
    END
    -- Loop through each batch
    WHILE @current_batch <= @max_batch
    BEGIN
        -- Check if batch exists (may have been deleted if already processed)
        IF NOT EXISTS (SELECT 1 FROM SN_CUSTOM_DATA_BATCH_CTRL WHERE BATCH_NUMBER = @current_batch)
        BEGIN
            SET @current_batch = @current_batch + 1;
            CONTINUE;
        END

        BEGIN TRY
            BEGIN TRANSACTION;

            SET @batch_start_time = SYSDATETIME();

            -- Truncate temporary tables
            TRUNCATE TABLE TEMP_MAX_STEP_RECORDS;
            TRUNCATE TABLE TEMP_FILTERED_DATA;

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
                FROM G_WORK_ORDER_OPERATION_STEPS gws WITH (NOLOCK)
                INNER JOIN SN_CUSTOM_DATA_BATCH_CTRL scdbc
                  ON scdbc.BUSINESS_UNIT = gws.BUSINESS_UNIT
                  AND scdbc.WORK_ORDER = gws.WORK_ORDER
                  AND scdbc.BATCH_NUMBER = @current_batch
            ) t
            WHERE t.rn = 1;

            UPDATE STATISTICS TEMP_MAX_STEP_RECORDS WITH FULLSCAN;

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
                    WHEN scd.NUMBER_VALUE IS NOT NULL THEN CAST(scd.NUMBER_VALUE AS NVARCHAR(50))
                    WHEN scd.DATE_VALUE IS NOT NULL THEN
                        CASE
                            WHEN CAST(scd.DATE_VALUE AS TIME) = '00:00:00.000'
                            THEN CONVERT(NVARCHAR(50), scd.DATE_VALUE, 101) -- MM/dd/yyyy for date only
                            ELSE CONVERT(NVARCHAR(50), scd.DATE_VALUE, 101) + ' ' + CONVERT(NVARCHAR(50), scd.DATE_VALUE, 108) -- MM/dd/yyyy HH:mm:ss for datetime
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
            FROM TEMP_MAX_STEP_RECORDS msr
            INNER JOIN G_OPERATION_HIST oh WITH (NOLOCK) ON oh.G_OPERATION_HIST_PK = msr.G_OPERATION_HIST_PK
            INNER JOIN G_UI_CUSTOM_RECORDS ucr WITH (NOLOCK)
                ON ucr.MODULE_NAME = 'SN'
                AND ucr.MODULE_FK = oh.G_OPERATION_PK
                AND ucr.MODULE_REV <= oh.REVISION
            -- Anti-join to find latest G_UI_CUSTOM_RECORDS revision (ucr2 IS NULL means ucr is the latest)
            LEFT JOIN G_UI_CUSTOM_RECORDS ucr2 WITH (NOLOCK)
                ON ucr2.MODULE_NAME = 'SN'
                AND ucr2.MODULE_FK = oh.G_OPERATION_PK
                AND ucr2.MODULE_REV <= oh.REVISION
                AND ucr2.MODULE_REV > ucr.MODULE_REV
            INNER JOIN G_UI_RECORDS_TO_ELEMENTS rte WITH (NOLOCK) ON rte.G_UI_CUSTOM_RECORDS_PK = ucr.G_UI_CUSTOM_RECORDS_PK
            INNER JOIN G_UI_ELEMENTS ue WITH (NOLOCK) ON ue.ELEMENT_ID = rte.G_UI_ELEMENTS_PK
                AND ue.REVISION = rte.G_UI_ELEMENTS_REVISION
                AND ue.DATA_CAPTURE_LEVEL = 'O'
                AND ue.ELEMENT_TYPE NOT IN ('sectionHeader', 'textarea', 'attachmentbarWithTextarea', 'spcDataEntry')
            LEFT JOIN SFE_BATCH_RECORDS sbr WITH (NOLOCK) ON sbr.SNSN = msr.minStepSn
                AND sbr.BUSINESS_UNIT = msr.BUSINESS_UNIT
            LEFT JOIN SN_CUSTOM_DATA scd WITH (NOLOCK) ON scd.BUSINESS_UNIT = msr.BUSINESS_UNIT
                AND scd.SNSN = msr.minStepSn
                AND scd.BATCH_NUMBER = sbr.BATCH_NUMBER
                AND scd.ELEMENT_ID = ue.ELEMENT_ID
                AND scd.SCREEN_NAME = 'shopData'
            -- Anti-join to find latest SN_CUSTOM_DATA revision (scd2 IS NULL means scd is the latest)
            LEFT JOIN SN_CUSTOM_DATA scd2 WITH (NOLOCK) ON scd2.BUSINESS_UNIT = msr.BUSINESS_UNIT
                AND scd2.SNSN = msr.minStepSn
                AND scd2.BATCH_NUMBER = sbr.BATCH_NUMBER
                AND scd2.ELEMENT_ID = ue.ELEMENT_ID
                AND scd2.SCREEN_NAME = 'shopData'
                AND scd2.REVISION > scd.REVISION
            WHERE ucr2.MODULE_REV IS NULL
                AND scd2.REVISION IS NULL;

            UPDATE STATISTICS TEMP_FILTERED_DATA WITH FULLSCAN;

            -- Delete existing records for this batch's work orders
            DELETE FROM SN_CUSTOM_DATA_SUMMARY
            WHERE EXISTS (
                SELECT 1 FROM TEMP_MAX_STEP_RECORDS tmsr
                WHERE tmsr.BUSINESS_UNIT = SN_CUSTOM_DATA_SUMMARY.BUSINESS_UNIT
                    AND tmsr.minStepSn = SN_CUSTOM_DATA_SUMMARY.SNSN
            );

            -- Insert regular elements (non-recordAsset, non-timeControlled, non-timeLapseEvent)
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT DISTINCT
                fd.BUSINESS_UNIT,
                fd.SNSN,
                fd.BATCH_NUMBER,
                CAST(fd.ELEMENT_ID AS NVARCHAR(50)) AS ELEMENT_ID,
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
                CAST(fd.ELEMENT_ID AS NVARCHAR(50)) AS ELEMENT_ID,
                fd.LABEL AS DISPLAY_NAME,
                fd.FormattedValue AS ELEMENT_VALUE,
                'string' AS DATA_TYPE
            FROM TEMP_FILTERED_DATA fd
            WHERE fd.ELEMENT_TYPE = 'recordAsset'
                AND ISNULL(JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType'), 'undefined') = 'undefined';

            -- Insert recordAsset grouped elements (assetNumber/assetFamily)
            WITH recordAssetGroupsRaw AS (
                SELECT
                    fd.BUSINESS_UNIT,
                    fd.SNSN,
                    fd.BATCH_NUMBER,
                    fd.ELEMENT_ID,
                    jt.groupName,
                    ISNULL(sacd.ASSET_VALUE, '') AS ASSET_VALUE,
                    JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType') AS ASSET_INPUT_TYPE,
                    ROW_NUMBER() OVER (
                        PARTITION BY fd.BUSINESS_UNIT, fd.SNSN, fd.BATCH_NUMBER, fd.ELEMENT_ID, jt.groupName
                        ORDER BY CASE WHEN sacd.ASSET_VALUE IS NOT NULL THEN 0 ELSE 1 END
                    ) AS rn
                FROM TEMP_FILTERED_DATA fd
                CROSS APPLY OPENJSON(fd.ATTRIBUTES, '$.recordAssetGroupsGrid') WITH (
                    groupNo INT '$.groupNo',
                    groupName NVARCHAR(45) '$.groupName'
                ) jt
                LEFT JOIN SN_ASSET_CUSTOM_DATA sacd WITH (NOLOCK)
                    ON sacd.SN_CUSTOM_DATA_PK = fd.SN_CUSTOM_DATA_PK
                    AND sacd.GROUP_NO = jt.groupNo
                WHERE fd.ELEMENT_TYPE = 'recordAsset'
                    AND JSON_VALUE(fd.ATTRIBUTES, '$.assetInputType') IN ('assetNumber', 'assetFamily')
                    AND ISJSON(fd.ATTRIBUTES) = 1
            )
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT
                BUSINESS_UNIT,
                SNSN,
                BATCH_NUMBER,
                CAST(ELEMENT_ID AS NVARCHAR(50)) + '_' + REPLACE(groupName, ' ', '_') AS ELEMENT_ID,
                CASE
                    WHEN ASSET_INPUT_TYPE = 'assetNumber' THEN
                        'Record Asset Number "' + groupName + '" When Used'
                    WHEN ASSET_INPUT_TYPE = 'assetFamily' THEN
                        'Record Asset From Asset Family "' + groupName + '" When Used'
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
                    'TIME_DURATION' AS ELEMENT_ID,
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
                    'START_TIME' AS ELEMENT_ID,
                    'Start Time' AS DISPLAY_NAME,
                    CASE
                        WHEN fd.START_TIME IS NOT NULL THEN CONVERT(NVARCHAR(50), fd.START_TIME, 101) + ' ' + CONVERT(NVARCHAR(50), fd.START_TIME, 108)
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
                    'END_TIME' AS ELEMENT_ID,
                    'End Time' AS DISPLAY_NAME,
                    CASE
                        WHEN fd.END_TIME IS NOT NULL THEN CONVERT(NVARCHAR(50), fd.END_TIME, 101) + ' ' + CONVERT(NVARCHAR(50), fd.END_TIME, 108)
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
                    'DURATION' AS ELEMENT_ID,
                    'Duration' AS DISPLAY_NAME,
                    ISNULL(JSON_VALUE(fd.ATTRIBUTES, '$.duration'), '') AS ELEMENT_VALUE,
                    'number' AS DATA_TYPE
                FROM TEMP_FILTERED_DATA fd
                WHERE fd.ELEMENT_TYPE = 'timeControlled'
                    AND ISJSON(fd.ATTRIBUTES) = 1
            ) timeControlledData;

            -- Insert timeLapseEvent elements (2 rows per element: timeLapseWarning, timeLapseExpirationDate)
            WITH timeLapseCompletionDates AS (
                SELECT DISTINCT
                    fd.BUSINESS_UNIT,
                    ue.ELEMENT_ID,
                    otlbr.SNSN,
                    otlbr.BATCH_NUMBER,
                    fd.FormattedValue AS COMPLETION_DATE
                FROM TEMP_FILTERED_DATA fd
                INNER JOIN OPERATION_TIME_LAPSE_DATA otld WITH (NOLOCK)
                    ON otld.OPERATION_CODE_COLLECTION_PK = fd.G_OPERATION_PK
                    AND otld.DATA_SEGMENT_PK = fd.G_UI_ELEMENTS_PK
                    AND otld.STEP_ORDER = fd.STEP_ORDER
                    AND otld.SUB_STEP_ORDER = fd.STEP_ORDER_SUB
                INNER JOIN OP_TIME_LAPSE_BATCH_REL otlbr WITH (NOLOCK)
                    ON otlbr.OPERATION_TIME_LAPSE_DATA_PK = otld.OPERATION_TIME_LAPSE_DATA_PK
                    AND otlbr.OP_COLLECTION_BATCH_NUMBER = fd.BATCH_NUMBER
                INNER JOIN G_WORK_ORDER_OPERATION_STEPS gwoos WITH (NOLOCK)
                    ON gwoos.STEP_SN = otlbr.SNSN
                    AND gwoos.BUSINESS_UNIT = fd.BUSINESS_UNIT
                    AND gwoos.WORK_ORDER = fd.WORK_ORDER
                INNER JOIN G_UI_ELEMENTS ue WITH (NOLOCK)
                    ON ue.G_UI_ELEMENTS_PK = otld.G_UI_ELEMENT_PK
                WHERE fd.ELEMENT_TYPE = 'datetime'
            )
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT * FROM (
                -- timeLapseWarning
                SELECT DISTINCT
                    fd.BUSINESS_UNIT,
                    fd.SNSN,
                    fd.BATCH_NUMBER,
                    'TIME_LAPSE_WARNING' AS ELEMENT_ID,
                    'Time Lapse Warning' AS DISPLAY_NAME,
                    CASE
                        WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.warnMinutes IS NOT NULL THEN
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.warnMinutes AS INT),
                                tlcd.COMPLETION_DATE), 101) + ' ' +
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.warnMinutes AS INT),
                                tlcd.COMPLETION_DATE), 108)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM TEMP_FILTERED_DATA fd
                LEFT JOIN timeLapseCompletionDates tlcd
                    ON tlcd.BUSINESS_UNIT = fd.BUSINESS_UNIT
                    AND tlcd.SNSN = fd.SNSN
                    AND tlcd.BATCH_NUMBER = fd.BATCH_NUMBER
                    AND tlcd.ELEMENT_ID = fd.ELEMENT_ID
                OUTER APPLY (
                    SELECT warnMinutes
                    FROM OPENJSON(fd.ATTRIBUTES) WITH (
                        elementId NUMERIC(10,0) '$.elementId',
                        warnMinutes NVARCHAR(50) '$.warnMinutes'
                    ) jt_inner
                    WHERE jt_inner.elementId = fd.ELEMENT_ID
                ) jt
                WHERE fd.ELEMENT_TYPE = 'timeLapseEvent'
                    AND ISJSON(fd.ATTRIBUTES) = 1

                UNION ALL

                -- timeLapseExpirationDate
                SELECT DISTINCT
                    fd.BUSINESS_UNIT,
                    fd.SNSN,
                    fd.BATCH_NUMBER,
                    'TIME_LAPSE_EXPIRATION_DATE' AS ELEMENT_ID,
                    'Time Lapse Expiration Date' AS DISPLAY_NAME,
                    CASE
                        WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.maxDuration IS NOT NULL THEN
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.maxDuration AS INT),
                                tlcd.COMPLETION_DATE), 101) + ' ' +
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.maxDuration AS INT),
                                tlcd.COMPLETION_DATE), 108)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM TEMP_FILTERED_DATA fd
                LEFT JOIN timeLapseCompletionDates tlcd
                    ON tlcd.BUSINESS_UNIT = fd.BUSINESS_UNIT
                    AND tlcd.SNSN = fd.SNSN
                    AND tlcd.BATCH_NUMBER = fd.BATCH_NUMBER
                    AND tlcd.ELEMENT_ID = fd.ELEMENT_ID
                OUTER APPLY (
                    SELECT maxDuration
                    FROM OPENJSON(fd.ATTRIBUTES) WITH (
                        elementId NUMERIC(10,0) '$.elementId',
                        maxDuration NVARCHAR(50) '$.maxDuration'
                    ) jt_inner
                    WHERE jt_inner.elementId = fd.ELEMENT_ID
                ) jt
                WHERE fd.ELEMENT_TYPE = 'timeLapseEvent'
                    AND ISJSON(fd.ATTRIBUTES) = 1
            ) timeLapseData;

            SET @batch_end_time = SYSDATETIME();

            -- Delete successfully processed batch from control table
            DELETE FROM SN_CUSTOM_DATA_BATCH_CTRL
            WHERE BATCH_NUMBER = @current_batch;

            -- Commit batch
            COMMIT TRANSACTION;

            SET @total_batches_processed = @total_batches_processed + 1;

            PRINT 'Batch ' + CAST(@current_batch AS NVARCHAR(10)) + ' completed successfully in ' +
                  CAST(DATEDIFF(MILLISECOND, @batch_start_time, @batch_end_time) / 1000.0 AS NVARCHAR(20)) + ' seconds';

        END TRY
        BEGIN CATCH
            -- Rollback batch on error
            ROLLBACK;
            SET @error_message = SUBSTRING(ERROR_MESSAGE(), 1, 200);
            SET @total_batches_failed = @total_batches_failed + 1;
            -- Update ERROR_MESSAGE for failed batch
            BEGIN TRANSACTION;
            UPDATE SN_CUSTOM_DATA_BATCH_CTRL
            SET ERROR_MESSAGE = @error_message
            WHERE BATCH_NUMBER = @current_batch;
            COMMIT TRANSACTION;
            PRINT 'Batch ' + CAST(@current_batch AS NVARCHAR(10)) + ' FAILED: ' + @error_message;

            -- Continue to next batch (don't abort entire process)
        END CATCH

        SET @current_batch = @current_batch + 1;

    END

    PRINT 'Total batches processed: ' + CAST(@total_batches_processed AS NVARCHAR(10));
    PRINT 'Total batches failed: ' + CAST(@total_batches_failed AS NVARCHAR(10));

    end_processing:
    IF @total_batches_failed > 0
    BEGIN
        PRINT 'Check SN_CUSTOM_DATA_BATCH_CTRL for failed batches';
        DECLARE @error_msg NVARCHAR(200) = 'Batch processing incomplete: ' + CAST(@total_batches_failed AS NVARCHAR(10)) + ' batches failed';
        THROW 50001, @error_msg, 1;
        RETURN;
    END
    ELSE
    BEGIN
        BEGIN TRY
            DROP TABLE SN_CUSTOM_DATA_BATCH_CTRL;
        END TRY
        BEGIN CATCH
            PRINT '  Warning: Could not drop SN_CUSTOM_DATA_BATCH_CTRL table - ' + ERROR_MESSAGE();
        END CATCH

        BEGIN TRY
            DROP TABLE TEMP_MAX_STEP_RECORDS;
        END TRY
        BEGIN CATCH
            PRINT '  Warning: Could not drop TEMP_MAX_STEP_RECORDS table - ' + ERROR_MESSAGE();
        END CATCH

        BEGIN TRY
            DROP TABLE TEMP_FILTERED_DATA;
        END TRY
        BEGIN CATCH
            PRINT '  Warning: Could not drop TEMP_FILTERED_DATA table - ' + ERROR_MESSAGE();
        END CATCH
    END
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END
GO
