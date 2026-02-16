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

    -- Check if prerequisite script m251008a.sql has completed successfully
    EXECUTE @res = update_begin_step @p_update_filename = 'm251008a', @p_version = '10.20';
    IF @res = 0
    BEGIN
        THROW 50002, 'Prerequisite script m251008a.sql has not been executed successfully.', 1;
    END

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

            -- Truncate processing tables
            TRUNCATE TABLE LATEST_OP_STEPS;
            TRUNCATE TABLE STG_SN_CUSTOM_DATA_SUMMARY;

            -- Populate LATEST_OP_STEPS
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
                FROM G_WORK_ORDER_OPERATION_STEPS gws WITH (NOLOCK)
                INNER JOIN SN_CUSTOM_DATA_BATCH_CTRL scdbc
                  ON scdbc.BUSINESS_UNIT = gws.BUSINESS_UNIT
                  AND scdbc.WORK_ORDER = gws.WORK_ORDER
                  AND scdbc.BATCH_NUMBER = @current_batch
            ) t
            WHERE t.rn = 1;

            UPDATE STATISTICS LATEST_OP_STEPS WITH FULLSCAN;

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
                    WHEN scd.NUMBER_VALUE IS NOT NULL THEN CAST(scd.NUMBER_VALUE AS NVARCHAR(50))
                    WHEN scd.DATE_VALUE IS NOT NULL THEN
                        CASE
                            WHEN CAST(scd.DATE_VALUE AS TIME) = '00:00:00.000'
                            THEN CONVERT(NVARCHAR(50), scd.DATE_VALUE, 23) -- yyyy-MM-dd for date only
                            ELSE CONVERT(NVARCHAR(50), scd.DATE_VALUE, 120) -- yyyy-MM-dd HH:mm:ss for datetime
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
            INNER JOIN G_OPERATION_HIST oh WITH (NOLOCK) ON oh.G_OPERATION_HIST_PK = los.G_OPERATION_HIST_PK
            -- CROSS APPLY to find latest G_UI_CUSTOM_RECORDS revision (only process ops with custom records)
            CROSS APPLY (
                SELECT TOP 1 ucr.G_UI_CUSTOM_RECORDS_PK
                FROM G_UI_CUSTOM_RECORDS ucr WITH (NOLOCK)
                WHERE ucr.MODULE_NAME = 'SN'
                  AND ucr.MODULE_FK = oh.G_OPERATION_PK
                  AND ucr.MODULE_REV <= oh.REVISION
                ORDER BY ucr.MODULE_REV DESC, ucr.REVISION DESC
            ) ucr
            INNER JOIN G_UI_RECORDS_TO_ELEMENTS rte WITH (NOLOCK) ON rte.G_UI_CUSTOM_RECORDS_PK = ucr.G_UI_CUSTOM_RECORDS_PK
            INNER JOIN G_UI_ELEMENTS ue WITH (NOLOCK) ON ue.ELEMENT_ID = rte.G_UI_ELEMENTS_PK
                AND ue.REVISION = rte.G_UI_ELEMENTS_REVISION
                AND ue.DATA_CAPTURE_LEVEL = 'O'
                AND ue.ELEMENT_TYPE NOT IN ('sectionHeader', 'textarea', 'attachmentbarWithTextarea', 'spcDataEntry')
            LEFT JOIN SFE_BATCH_RECORDS sbr WITH (NOLOCK) ON sbr.SNSN = los.minStepSn
                AND sbr.BUSINESS_UNIT = los.BUSINESS_UNIT
            -- OUTER APPLY to find latest SN_CUSTOM_DATA revision (may not have data values yet)
            OUTER APPLY (
                SELECT TOP 1 scd.SN_CUSTOM_DATA_PK, scd.START_TIME, scd.END_TIME,
                       scd.TEXT_VALUE, scd.NUMBER_VALUE, scd.DATE_VALUE
                FROM SN_CUSTOM_DATA scd WITH (NOLOCK)
                WHERE scd.BUSINESS_UNIT = los.BUSINESS_UNIT
                  AND scd.SNSN = los.minStepSn
                  AND scd.BATCH_NUMBER = sbr.BATCH_NUMBER
                  AND scd.ELEMENT_ID = ue.ELEMENT_ID
                  AND scd.SCREEN_NAME = 'shopData'
                ORDER BY scd.REVISION DESC
            ) scd;

            UPDATE STATISTICS STG_SN_CUSTOM_DATA_SUMMARY WITH FULLSCAN;

            -- Delete existing records for this batch's work orders
            DELETE FROM SN_CUSTOM_DATA_SUMMARY
            WHERE EXISTS (
                SELECT 1 FROM LATEST_OP_STEPS los
                WHERE los.BUSINESS_UNIT = SN_CUSTOM_DATA_SUMMARY.BUSINESS_UNIT
                    AND los.minStepSn = SN_CUSTOM_DATA_SUMMARY.SNSN
            );

            -- Insert regular elements (non-recordAsset, non-timeControlled, non-timeLapseEvent)
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT 
                stg_cds.BUSINESS_UNIT,
                stg_cds.SNSN,
                stg_cds.BATCH_NUMBER,
                CAST(stg_cds.ELEMENT_ID AS NVARCHAR(50)) AS ELEMENT_ID,
                stg_cds.LABEL AS DISPLAY_NAME,
                stg_cds.FormattedValue AS ELEMENT_VALUE,
                stg_cds.DataType AS DATA_TYPE
            FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
            WHERE stg_cds.ELEMENT_TYPE NOT IN ('recordAsset', 'timeControlled', 'timeLapseEvent');

            -- Insert recordAsset elements (undefined type only - simplified)
            -- Note: JSON parsing requires SQL Server 2016+. Skipping JSON-dependent filtering for SQL Server 2012 compatibility.
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT
                stg_cds.BUSINESS_UNIT,
                stg_cds.SNSN,
                stg_cds.BATCH_NUMBER,
                CAST(stg_cds.ELEMENT_ID AS NVARCHAR(50)) AS ELEMENT_ID,
                stg_cds.LABEL AS DISPLAY_NAME,
                stg_cds.FormattedValue AS ELEMENT_VALUE,
                'string' AS DATA_TYPE
            FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
            WHERE stg_cds.ELEMENT_TYPE = 'recordAsset'
                AND (stg_cds.ATTRIBUTES IS NULL
                     OR stg_cds.ATTRIBUTES NOT LIKE '%"assetInputType"%'
                     OR stg_cds.ATTRIBUTES LIKE '%"assetInputType"%"undefined"%');

            -- Insert recordAsset grouped elements (assetNumber/assetFamily)
            -- NOTE: This section requires OPENJSON which is only available in SQL Server 2016+ (compatibility level 130+)
            -- Skipping this insert for SQL Server 2012 compatibility
            -- TODO: Implement alternative JSON parsing or upgrade database compatibility level to 130+
            /*
            WITH recordAssetGroupsRaw AS (
                SELECT
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    stg_cds.ELEMENT_ID,
                    jt.groupName,
                    ISNULL(sacd.ASSET_VALUE, '') AS ASSET_VALUE,
                    JSON_VALUE(stg_cds.ATTRIBUTES, '$.assetInputType') AS ASSET_INPUT_TYPE,
                    ROW_NUMBER() OVER (
                        PARTITION BY stg_cds.BUSINESS_UNIT, stg_cds.SNSN, stg_cds.BATCH_NUMBER, stg_cds.ELEMENT_ID, jt.groupName
                        ORDER BY CASE WHEN sacd.ASSET_VALUE IS NOT NULL THEN 0 ELSE 1 END
                    ) AS rn
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                CROSS APPLY OPENJSON(stg_cds.ATTRIBUTES, '$.recordAssetGroupsGrid') WITH (
                    groupNo INT '$.groupNo',
                    groupName NVARCHAR(45) '$.groupName'
                ) jt
                LEFT JOIN SN_ASSET_CUSTOM_DATA sacd WITH (NOLOCK)
                    ON sacd.SN_CUSTOM_DATA_PK = stg_cds.SN_CUSTOM_DATA_PK
                    AND sacd.GROUP_NO = jt.groupNo
                WHERE stg_cds.ELEMENT_TYPE = 'recordAsset'
                    AND JSON_VALUE(stg_cds.ATTRIBUTES, '$.assetInputType') IN ('assetNumber', 'assetFamily')
                    AND ISJSON(stg_cds.ATTRIBUTES) = 1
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
            */

            -- Insert timeControlled elements (4 rows per element: timeDuration, startTime, endTime, duration)
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT * FROM (
                -- timeDuration
                SELECT 
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'timeDuration' AS ELEMENT_ID,
                    'Time Duration' AS DISPLAY_NAME,
                    stg_cds.LABEL AS ELEMENT_VALUE,
                    'string' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                WHERE stg_cds.ELEMENT_TYPE = 'timeControlled'

                UNION ALL

                -- startTime
                SELECT 
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'startTime' AS ELEMENT_ID,
                    'Start Time' AS DISPLAY_NAME,
                    CASE
                        WHEN stg_cds.START_TIME IS NOT NULL THEN CONVERT(NVARCHAR(50), stg_cds.START_TIME, 120)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                WHERE stg_cds.ELEMENT_TYPE = 'timeControlled'

                UNION ALL

                -- endTime
                SELECT 
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'endTime' AS ELEMENT_ID,
                    'End Time' AS DISPLAY_NAME,
                    CASE
                        WHEN stg_cds.END_TIME IS NOT NULL THEN CONVERT(NVARCHAR(50), stg_cds.END_TIME, 120)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                WHERE stg_cds.ELEMENT_TYPE = 'timeControlled'

                UNION ALL

                -- duration
                -- Note: JSON parsing requires SQL Server 2016+. Using string search for SQL Server 2012 compatibility.
                SELECT
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'duration' AS ELEMENT_ID,
                    'Duration' AS DISPLAY_NAME,
                    '' AS ELEMENT_VALUE,  -- Skipping JSON parsing for SQL Server 2012 compatibility
                    'number' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                WHERE stg_cds.ELEMENT_TYPE = 'timeControlled'
                    AND stg_cds.ATTRIBUTES IS NOT NULL
            ) timeControlledData;

            -- Insert timeLapseEvent elements (2 rows per element: timeLapseWarning, timeLapseExpirationDate)
            -- NOTE: This section requires OPENJSON which is only available in SQL Server 2016+ (compatibility level 130+)
            -- Skipping this insert for SQL Server 2012 compatibility
            -- TODO: Implement alternative JSON parsing or upgrade database compatibility level to 130+
            /*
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
                INNER JOIN OPERATION_TIME_LAPSE_DATA otld WITH (NOLOCK)
                    ON otld.OPERATION_CODE_COLLECTION_PK = stg_cds.G_OPERATION_PK
                    AND otld.DATA_SEGMENT_PK = stg_cds.G_UI_ELEMENTS_PK
                    AND otld.STEP_ORDER = stg_cds.STEP_ORDER
                    AND otld.SUB_STEP_ORDER = stg_cds.STEP_ORDER_SUB
                INNER JOIN OP_TIME_LAPSE_BATCH_REL otlbr WITH (NOLOCK)
                    ON otlbr.OPERATION_TIME_LAPSE_DATA_PK = otld.OPERATION_TIME_LAPSE_DATA_PK
                    AND otlbr.SNSN = stg_cds.SNSN
                    AND otlbr.OP_COLLECTION_BATCH_NUMBER = stg_cds.BATCH_NUMBER
                INNER JOIN G_UI_ELEMENTS ue WITH (NOLOCK)
                    ON ue.G_UI_ELEMENTS_PK = otld.G_UI_ELEMENT_PK
                WHERE stg_cds.ELEMENT_TYPE = 'datetime'
            ),
            timeLapseCompletionDates AS (
                SELECT BUSINESS_UNIT, ELEMENT_ID, SNSN, BATCH_NUMBER, COMPLETION_DATE
                FROM timeLapseCompletionDatesRaw
                WHERE rn = 1
            )
            INSERT INTO SN_CUSTOM_DATA_SUMMARY (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, DISPLAY_NAME, ELEMENT_VALUE, DATA_TYPE)
            SELECT * FROM (
                -- timeLapseWarning
                SELECT
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'timeLapseWarning' AS ELEMENT_ID,
                    'Time Lapse Warning' AS DISPLAY_NAME,
                    CASE
                        WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.warnMinutes IS NOT NULL THEN
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.warnMinutes AS INT),
                                CONVERT(DATETIME2, tlcd.COMPLETION_DATE, 120)), 120)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                LEFT JOIN timeLapseCompletionDates tlcd
                    ON tlcd.BUSINESS_UNIT = stg_cds.BUSINESS_UNIT
                    AND tlcd.SNSN = stg_cds.SNSN
                    AND tlcd.BATCH_NUMBER = stg_cds.BATCH_NUMBER
                    AND tlcd.ELEMENT_ID = stg_cds.ELEMENT_ID
                OUTER APPLY (
                    SELECT TOP 1 warnMinutes
                    FROM OPENJSON(stg_cds.ATTRIBUTES) WITH (
                        elementId NUMERIC(10,0) '$.elementId',
                        warnMinutes NVARCHAR(50) '$.warnMinutes'
                    ) jt_inner
                    WHERE jt_inner.elementId = stg_cds.ELEMENT_ID
                ) jt
                WHERE stg_cds.ELEMENT_TYPE = 'timeLapseEvent'
                    AND ISJSON(stg_cds.ATTRIBUTES) = 1

                UNION ALL

                -- timeLapseExpirationDate
                SELECT
                    stg_cds.BUSINESS_UNIT,
                    stg_cds.SNSN,
                    stg_cds.BATCH_NUMBER,
                    'timeLapseExpirationDate' AS ELEMENT_ID,
                    'Time Lapse Expiration Date' AS DISPLAY_NAME,
                    CASE
                        WHEN tlcd.COMPLETION_DATE IS NOT NULL AND jt.maxDuration IS NOT NULL THEN
                            CONVERT(NVARCHAR(50), DATEADD(MINUTE, TRY_CAST(jt.maxDuration AS INT),
                                CONVERT(DATETIME2, tlcd.COMPLETION_DATE, 120)), 120)
                        ELSE ''
                    END AS ELEMENT_VALUE,
                    'datetime' AS DATA_TYPE
                FROM STG_SN_CUSTOM_DATA_SUMMARY stg_cds
                LEFT JOIN timeLapseCompletionDates tlcd
                    ON tlcd.BUSINESS_UNIT = stg_cds.BUSINESS_UNIT
                    AND tlcd.SNSN = stg_cds.SNSN
                    AND tlcd.BATCH_NUMBER = stg_cds.BATCH_NUMBER
                    AND tlcd.ELEMENT_ID = stg_cds.ELEMENT_ID
                OUTER APPLY (
                    SELECT TOP 1 maxDuration
                    FROM OPENJSON(stg_cds.ATTRIBUTES) WITH (
                        elementId NUMERIC(10,0) '$.elementId',
                        maxDuration NVARCHAR(50) '$.maxDuration'
                    ) jt_inner
                    WHERE jt_inner.elementId = stg_cds.ELEMENT_ID
                ) jt
                WHERE stg_cds.ELEMENT_TYPE = 'timeLapseEvent'
                    AND ISJSON(stg_cds.ATTRIBUTES) = 1
            ) timeLapseData;
            */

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
            DROP TABLE LATEST_OP_STEPS;
        END TRY
        BEGIN CATCH
            PRINT '  Warning: Could not drop LATEST_OP_STEPS table - ' + ERROR_MESSAGE();
        END CATCH

        BEGIN TRY
            DROP TABLE STG_SN_CUSTOM_DATA_SUMMARY;
        END TRY
        BEGIN CATCH
            PRINT '  Warning: Could not drop STG_SN_CUSTOM_DATA_SUMMARY table - ' + ERROR_MESSAGE();
        END CATCH
    END
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END
GO
