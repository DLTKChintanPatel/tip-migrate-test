/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/08/2025
   versions: 10.20
      issue: 2481414
       desc: Setup script for batch processing of SN_CUSTOM_DATA_SUMMARY
             Creates tables, indexes, and populates batch control table with work orders.
*/


DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @work_order_count INT
DECLARE @batch_count INT

SELECT @filename = 'm251008a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename
    RETURN
END
ELSE
BEGIN
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Create SN_CUSTOM_DATA_SUMMARY table
    IF dbo.tableExists('SN_CUSTOM_DATA_SUMMARY') = 0
    BEGIN
        CREATE TABLE SN_CUSTOM_DATA_SUMMARY (
            SN_CUSTOM_DATA_SUMMARY_PK NUMERIC(10,0) IDENTITY(1,1) PRIMARY KEY,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            SNSN NUMERIC(10,0) NOT NULL,
            BATCH_NUMBER NVARCHAR(3) NULL,
            ELEMENT_ID NVARCHAR(60) NOT NULL,
            DISPLAY_NAME NVARCHAR(100) NULL,
            ELEMENT_VALUE NVARCHAR(255) NULL,
            DATA_TYPE NVARCHAR(10) NULL
        );
        PRINT 'Created SN_CUSTOM_DATA_SUMMARY table';
    END
    ELSE
    BEGIN
        PRINT 'SN_CUSTOM_DATA_SUMMARY table already exists';
    END

    IF dbo.indexExists('SN_CUSTOM_DATA_SUMMARY', 'SN_CUSTOM_DATA_SUMMARY001') = 0
    BEGIN
        CREATE UNIQUE INDEX SN_CUSTOM_DATA_SUMMARY001 ON SN_CUSTOM_DATA_SUMMARY(BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID);
        PRINT 'Created SN_CUSTOM_DATA_SUMMARY001 index';
    END
    ELSE
    BEGIN
        PRINT 'SN_CUSTOM_DATA_SUMMARY001 index already exists';
    END

    -- Create SN_CUSTOM_DATA_BATCH_CTRL table
    IF dbo.tableExists('SN_CUSTOM_DATA_BATCH_CTRL') = 0
    BEGIN
        CREATE TABLE SN_CUSTOM_DATA_BATCH_CTRL (
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            WORK_ORDER NVARCHAR(50) NOT NULL,
            BATCH_NUMBER NUMERIC(10,0) NOT NULL,
            ERROR_MESSAGE NVARCHAR(200) NULL
        );
        PRINT 'Created SN_CUSTOM_DATA_BATCH_CTRL table';
    END
    ELSE
    BEGIN
        PRINT 'SN_CUSTOM_DATA_BATCH_CTRL table already exists';
    END

    IF dbo.indexExists('SN_CUSTOM_DATA_BATCH_CTRL', 'SN_CUSTOM_DATA_BATCH_CTRL001') = 0
    BEGIN
        CREATE INDEX SN_CUSTOM_DATA_BATCH_CTRL001 ON SN_CUSTOM_DATA_BATCH_CTRL(BATCH_NUMBER, BUSINESS_UNIT, WORK_ORDER);
        PRINT 'Created SN_CUSTOM_DATA_BATCH_CTRL001 index';
    END
    ELSE
    BEGIN
        PRINT 'SN_CUSTOM_DATA_BATCH_CTRL001 index already exists';
    END

    -- Create LATEST_OP_STEPS table (stores the latest operation steps for improved performance)
    IF dbo.tableExists('LATEST_OP_STEPS') = 0
    BEGIN
        CREATE TABLE LATEST_OP_STEPS (
            BUSINESS_UNIT NVARCHAR(3),
            STEP_ORDER NUMERIC(10,0),
            STEP_ORDER_SUB NUMERIC(10,0),
            G_OPERATION_HIST_PK NUMERIC(10,0),
            minStepSn NUMERIC(10,0)
        );
        PRINT 'Created LATEST_OP_STEPS table';
    END
    ELSE
    BEGIN
        PRINT 'LATEST_OP_STEPS table already exists';
    END

    -- Create STG_SN_CUSTOM_DATA_SUMMARY table (staging table for improved performance)
    IF dbo.tableExists('STG_SN_CUSTOM_DATA_SUMMARY') = 0
    BEGIN
        CREATE TABLE STG_SN_CUSTOM_DATA_SUMMARY (
            BUSINESS_UNIT NVARCHAR(3),
            SNSN NUMERIC(10,0),
            STEP_ORDER NUMERIC(10,0),
            STEP_ORDER_SUB NUMERIC(10,0),
            BATCH_NUMBER NVARCHAR(3),
            G_OPERATION_PK NUMERIC(10,0),
            ELEMENT_ID NUMERIC(10,0),
            G_UI_ELEMENTS_PK NUMERIC(10,0),
            LABEL NVARCHAR(40),
            ELEMENT_TYPE NVARCHAR(30),
            ATTRIBUTES NVARCHAR(MAX),
            SN_CUSTOM_DATA_PK NUMERIC(10,0),
            START_TIME DATETIME2,
            END_TIME DATETIME2,
            FormattedValue NVARCHAR(255),
            DataType NVARCHAR(10)
        );
        PRINT 'Created STG_SN_CUSTOM_DATA_SUMMARY table';
    END
    ELSE
    BEGIN
        PRINT 'STG_SN_CUSTOM_DATA_SUMMARY table already exists';
    END

    -- Create performance optimization indexes on existing tables

    -- Index for SN_CUSTOM_DATA to optimize finding latest revision
    IF dbo.indexExists('SN_CUSTOM_DATA', 'SN_CUSTOM_DATA004') = 0
    BEGIN
        CREATE INDEX SN_CUSTOM_DATA004 ON SN_CUSTOM_DATA(BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID, SCREEN_NAME, REVISION DESC);
        PRINT 'Created SN_CUSTOM_DATA004 index';
    END
    ELSE
    BEGIN
        PRINT 'SN_CUSTOM_DATA004 index already exists';
    END

    -- Index for G_UI_CUSTOM_RECORDS to optimize finding latest revision
    IF dbo.indexExists('G_UI_CUSTOM_RECORDS', 'G_UI_CUSTOM_RECORDS002') = 0
    BEGIN
        CREATE INDEX G_UI_CUSTOM_RECORDS002 ON G_UI_CUSTOM_RECORDS(MODULE_NAME, MODULE_FK, MODULE_REV DESC);
        PRINT 'Created G_UI_CUSTOM_RECORDS002 index';
    END
    ELSE
    BEGIN
        PRINT 'G_UI_CUSTOM_RECORDS002 index already exists';
    END

    -- Index for OPERATION_TIME_LAPSE_DATA to optimize join in timeLapseCompletionDates CTE
    IF dbo.indexExists('OPERATION_TIME_LAPSE_DATA', 'OPERATION_TIME_LAPSE_DATA002') = 0
    BEGIN
        CREATE INDEX OPERATION_TIME_LAPSE_DATA002 ON OPERATION_TIME_LAPSE_DATA(OPERATION_CODE_COLLECTION_PK, DATA_SEGMENT_PK, STEP_ORDER, SUB_STEP_ORDER);
        PRINT 'Created OPERATION_TIME_LAPSE_DATA002 index';
    END
    ELSE
    BEGIN
        PRINT 'OPERATION_TIME_LAPSE_DATA002 index already exists';
    END

    -- Clear any existing data from SN_CUSTOM_DATA_BATCH_CTRL to ensure clean state
    TRUNCATE TABLE SN_CUSTOM_DATA_BATCH_CTRL;

    -- Populate SN_CUSTOM_DATA_BATCH_CTRL with all work orders grouped into batches of 1000
    INSERT INTO SN_CUSTOM_DATA_BATCH_CTRL (BUSINESS_UNIT, WORK_ORDER, BATCH_NUMBER)
    SELECT
        BUSINESS_UNIT,
        WORK_ORDER,
        CEILING(CAST(ROW_NUMBER() OVER (ORDER BY BUSINESS_UNIT, WORK_ORDER) AS FLOAT) / 1000) AS BATCH_NUMBER
    FROM (
        SELECT DISTINCT BUSINESS_UNIT, WORK_ORDER
        FROM G_WORK_ORDER_OPERATION_STEPS WITH (NOLOCK)
    ) t;

    SET @work_order_count = @@ROWCOUNT;

    UPDATE STATISTICS SN_CUSTOM_DATA_BATCH_CTRL WITH FULLSCAN;
    SELECT @batch_count = MAX(BATCH_NUMBER)
    FROM SN_CUSTOM_DATA_BATCH_CTRL;

    PRINT 'Populated ' + CAST(@work_order_count AS NVARCHAR(10)) + ' work orders into ' + CAST(@batch_count AS NVARCHAR(10)) + ' batches';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END
GO