/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/13/2024
   versions: 10.18.5
      issue: 2214165
       desc: 
            - Increase the size of the OPERATION_CODE and SEQ_SUPP_NUM columns of the DM_WHERE_USED table
            - Backfill the DM_WHERE_USED table for the DM attachments linked from Shop Data.
*/

-- Drop the procedure if it already exists
IF OBJECT_ID('backfillDmWhereUsed', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE backfillDmWhereUsed;
END;
GO

-- Create the procedure to backfill the DM_WHERE_USED table
CREATE PROCEDURE backfillDmWhereUsed
    @attachmentModule NVARCHAR(10),
    @attachBarName NVARCHAR(40),
    @sourceTable NVARCHAR(40),
    @attchmentGrpColumn NVARCHAR(40),
    @dateRevisedColumn NVARCHAR(40),
    @revisedByColumn NVARCHAR(40)
AS
BEGIN
    DECLARE @critTable NVARCHAR(40);
    DECLARE @grpTable NVARCHAR(40);
    DECLARE @sqlStmt NVARCHAR(4000);
    DECLARE @useNewColumnNames bit = 0;
    DECLARE @routeRevColumn NVARCHAR(50);

    SET NOCOUNT ON;

    -- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
    IF COL_LENGTH('G_WORK_ORDERS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
        SET @useNewColumnNames = 1;

    IF @useNewColumnNames = 1
        SET @routeRevColumn = 'AUDIT_TRAIL_REVISION';
    ELSE
        SET @routeRevColumn = 'ROUTE_REV';

    SET @critTable = @attachmentModule + '_CRIT_ATTACH';
    SET @grpTable = @attachmentModule + '_GRP_TO_ATTACH';

    SET @sqlStmt = '
    MERGE DM_WHERE_USED AS target
    USING (
        SELECT
            grp.AT_SN,
            grp.ATTACHMENT_GRP,
            grp.BUSINESS_UNIT,
            crit.DMSN_BUSINESS_UNIT,
            crit.DMSN,
            crit.STORE_DOC,
            src.' + @dateRevisedColumn + ' AS DATE_REVISED,
            src.' + @revisedByColumn + ' AS REVISED_BY,
            ' + CASE
                WHEN @sourceTable = 'G_WORK_ORDERS' THEN 'src.PART_NUMBER'
                ELSE 'src2.PART_NUMBER'
            END + ',
            ' + CASE
                WHEN @sourceTable = 'ACTION_ITEM' THEN 'src.ACTION_ITEM_NUMBER'
                ELSE 'NULL'
            END + ' AS CRIT_TASK_SERIAL,
            src.WORK_ORDER,
            ' + CASE 
                WHEN @sourceTable = 'G_WORK_ORDERS' THEN 'NULL'
                ELSE 'src.OPERATION_CODE + '' '' + CAST(src.STEP_ORDER AS VARCHAR(10)) + '' '' + CAST(src.STEP_ORDER_SUB AS VARCHAR(10))'
            END + ' AS OPERATION_CODE,
            ' + CASE
                WHEN @sourceTable = 'G_WORK_ORDER_OPERATION_STEPS' THEN 'src.PLAN_NUMBER'
                WHEN @sourceTable = 'ACTION_ITEM' THEN 'src3.PLAN_NUMBER'
                ELSE 'NULL'
            END + ' AS PLAN_NUMBER,
            ' + CASE
                WHEN @sourceTable = 'G_WORK_ORDER_OPERATION_STEPS' THEN 'src.PLAN_REVISION'
                WHEN @sourceTable = 'ACTION_ITEM' THEN 'src3.PLAN_REVISION'
                ELSE 'NULL'
            END + ' AS PLAN_REVISION,
            ROW_NUMBER() OVER (
                PARTITION BY grp.AT_SN, grp.BUSINESS_UNIT
                ORDER BY grp.ATTACHMENT_GRP
            ) AS ROW_NUM
        FROM ' + @sourceTable + ' src ' + 
        CASE
            WHEN @sourceTable <> 'G_WORK_ORDERS' THEN '
            JOIN G_WORK_ORDERS src2
            ON src.WORK_ORDER = src2.WORK_ORDER
                AND src.BUSINESS_UNIT = src2.BUSINESS_UNIT'
            ELSE ''
        END + 
        CASE
            WHEN @sourceTable = 'ACTION_ITEM' THEN '
            LEFT JOIN G_WORK_ORDER_OPERATION_STEPS src3
            ON src.WORK_ORDER = src3.WORK_ORDER
                AND src.STEP_ORDER = src3.STEP_ORDER
                AND src.STEP_ORDER_SUB = src3.STEP_ORDER_SUB
                AND src2.' + @routeRevColumn + ' = src3.' + @routeRevColumn + '
                AND src.BUSINESS_UNIT = src3.BUSINESS_UNIT'
            ELSE ''
        END + '
        JOIN ' + @grpTable + ' grp 
        ON grp.ATTACHMENT_GRP = src.' + @attchmentGrpColumn + '
            AND grp.BUSINESS_UNIT = src.BUSINESS_UNIT
            AND grp.R_STATUS = ''A''
        JOIN ' + @critTable + ' crit
        ON crit.AT_SN = grp.AT_SN
            AND crit.AT_REV = grp.AT_REV
            AND crit.BUSINESS_UNIT = grp.BUSINESS_UNIT
            AND crit.DMSN > 0
    ) AS source
    ON target.AT_SN = source.AT_SN
       AND target.MODULE_CODE = ''' + @attachmentModule + '''
       AND target.BUSINESS_UNIT = source.BUSINESS_UNIT
    WHEN MATCHED AND target.ATTACH_BAR_NAME IS NULL AND source.ROW_NUM = 1 THEN
        UPDATE SET
            target.ORIGINATING_BUSINESS_UNIT = source.DMSN_BUSINESS_UNIT,
            target.WHERE_USED_MODULE = ''WO'',
            target.ATTACH_BAR_NAME = ''' + @attachBarName + ''',
            target.PART_ASSET_NUM = source.PART_NUMBER,
            target.CRIT_TASK_SERIAL = source.CRIT_TASK_SERIAL,
            target.SEQ_SUPP_NUM = source.WORK_ORDER,
            target.OPERATION_CODE = source.OPERATION_CODE,
            target.PLAN_NUMBER = source.PLAN_NUMBER,
            target.PLAN_REVISION = source.PLAN_REVISION
    WHEN NOT MATCHED BY TARGET AND source.ROW_NUM = 1 THEN 
        INSERT (AT_SN, ATTACHMENT_GRP, BUSINESS_UNIT, ORIGINATING_BUSINESS_UNIT,
                MODULE_CODE, WHERE_USED_MODULE, ATTACH_BAR_NAME, DMSN,
                LINKED, DATE_REVISED, REVISED_BY,
                PART_ASSET_NUM, CRIT_TASK_SERIAL, PARAM_TYPE_CODE, SEQ_SUPP_NUM,
                OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION)
        VALUES (source.AT_SN, source.ATTACHMENT_GRP, source.BUSINESS_UNIT, source.DMSN_BUSINESS_UNIT,
                ''' + @attachmentModule + ''', ''WO'', ''' + @attachBarName + ''', source.DMSN,
                source.STORE_DOC, ISNULL(source.DATE_REVISED, GETDATE()), ISNULL(source.REVISED_BY, ''system''),
                source.PART_NUMBER, source.CRIT_TASK_SERIAL, NULL, source.WORK_ORDER,
                source.OPERATION_CODE, source.PLAN_NUMBER, source.PLAN_REVISION);
    ';

    BEGIN TRY
        EXEC sp_executesql @sqlStmt;
    END TRY
    BEGIN CATCH
        THROW;
    END CATCH;
END;
GO


DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
SELECT @filename = 'm240913a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.5';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;
ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	ALTER TABLE DM_WHERE_USED ALTER COLUMN OPERATION_CODE NVARCHAR(40);

	ALTER TABLE DM_WHERE_USED ALTER COLUMN SEQ_SUPP_NUM NVARCHAR(50);

    -- MD > Work Order > Notes
    EXECUTE backfillDmWhereUsed 
        @attachmentModule = 'G', 
        @attachBarName = 'WO Notes', 
        @sourceTable = 'G_WORK_ORDERS', 
        @attchmentGrpColumn = 'ATTACHMENT_GRP', 
        @dateRevisedColumn = 'DATE_MODIFIED_ROUTING', 
        @revisedByColumn = 'WHO_MODIFIED_ROUTING';

    -- SFE > Shop Floor > Shop Data > Operation Notes
    EXECUTE backfillDmWhereUsed 
        @attachmentModule = 'G', 
        @attachBarName = 'Operation Notes', 
        @sourceTable = 'G_WORK_ORDER_OPERATION_STEPS', 
        @attchmentGrpColumn = 'STEP_ORDER_ATTACHMENT_GRP', 
        @dateRevisedColumn = 'DATE_MODIFIED_STEP', 
        @revisedByColumn = 'WHO_MODIFIED_STEP';

    -- SFE > Shop Floor > Shop Data > Action Item
    EXECUTE backfillDmWhereUsed 
        @attachmentModule = 'SN', 
        @attachBarName = 'Action Item', 
        @sourceTable = 'ACTION_ITEM', 
        @attchmentGrpColumn = 'ACTION_ITEM_ATTACHMENT_GRP', 
        @dateRevisedColumn = 'DATE_REVISED', 
        @revisedByColumn = 'REVISED_BY';

    -- SFE > Shop Floor > Shop Data > Resolution
    EXECUTE backfillDmWhereUsed 
        @attachmentModule = 'SN', 
        @attachBarName = 'Resolution', 
        @sourceTable = 'ACTION_ITEM', 
        @attchmentGrpColumn = 'RESOLUTION_ATTACHMENT_GRP', 
        @dateRevisedColumn = 'DATE_REVISED', 
        @revisedByColumn = 'REVISED_BY';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

-- Drop the procedure after use
IF OBJECT_ID('backfillDmWhereUsed', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE backfillDmWhereUsed;
END;
GO
