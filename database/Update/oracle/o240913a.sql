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

-- Create the procedure to backfill the DM_WHERE_USED table
CREATE OR REPLACE PROCEDURE backfillDmWhereUsed(
    attachmentModule NVARCHAR2,
    attachBarName NVARCHAR2,
    sourceTable NVARCHAR2,
    attchmentGrpColumn NVARCHAR2,
    dateRevisedColumn NVARCHAR2,
    revisedByColumn NVARCHAR2
) AS
    critTable NVARCHAR2(40);
    grpTable NVARCHAR2(40);
    sqlStmt CLOB;
    editionable_error EXCEPTION;
    PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
    critTable := attachmentModule || '_CRIT_ATTACH';
    grpTable := attachmentModule || '_GRP_TO_ATTACH';

    sqlStmt := '
    MERGE INTO DM_WHERE_USED target
    USING (
        SELECT
            grp.AT_SN,
            grp.ATTACHMENT_GRP,
            grp.BUSINESS_UNIT,
            crit.DMSN_BUSINESS_UNIT,
            crit.DMSN,
            crit.STORE_DOC,
            src.' || dateRevisedColumn || ' AS DATE_REVISED,
            src.' || revisedByColumn || ' AS REVISED_BY,
            ' || CASE
                WHEN sourceTable = 'G_WORK_ORDERS' THEN 'src.PART_NUMBER'
                ELSE 'src2.PART_NUMBER'
            END || ',
            ' || CASE
                WHEN sourceTable = 'ACTION_ITEM' THEN 'src.ACTION_ITEM_NUMBER'
                ELSE 'NULL'
            END || ' AS CRIT_TASK_SERIAL,
            src.WORK_ORDER,
            ' || CASE
                WHEN sourceTable = 'G_WORK_ORDERS' THEN 'NULL'
                ELSE 'src.OPERATION_CODE || '' '' || CAST(src.STEP_ORDER AS VARCHAR2(10)) || '' '' || CAST(src.STEP_ORDER_SUB AS VARCHAR2(10))'
            END || ' AS OPERATION_CODE,
            ' || CASE
                WHEN sourceTable = 'G_WORK_ORDER_OPERATION_STEPS' THEN 'src.PLAN_NUMBER'
                WHEN sourceTable = 'ACTION_ITEM' THEN 'src3.PLAN_NUMBER'
                ELSE 'NULL'
            END || ' AS PLAN_NUMBER,
            ' || CASE
                WHEN sourceTable = 'G_WORK_ORDER_OPERATION_STEPS' THEN 'src.PLAN_REVISION'
                WHEN sourceTable = 'ACTION_ITEM' THEN 'src3.PLAN_REVISION'
                ELSE 'NULL'
            END || ' AS PLAN_REVISION,
            ROW_NUMBER() OVER (
                PARTITION BY grp.AT_SN, grp.BUSINESS_UNIT
                ORDER BY grp.ATTACHMENT_GRP
            ) AS ROW_NUM
        FROM ' || sourceTable || ' src ' || 
        CASE
            WHEN sourceTable <> 'G_WORK_ORDERS' THEN '
            JOIN G_WORK_ORDERS src2
            ON src.WORK_ORDER = src2.WORK_ORDER
                AND src.BUSINESS_UNIT = src2.BUSINESS_UNIT'
            ELSE ''
        END || 
        CASE
            WHEN sourceTable = 'ACTION_ITEM' THEN '
            LEFT JOIN G_WORK_ORDER_OPERATION_STEPS src3
            ON src.WORK_ORDER = src3.WORK_ORDER
                AND src.STEP_ORDER = src3.STEP_ORDER
                AND src.STEP_ORDER_SUB = src3.STEP_ORDER_SUB
                AND src2.ROUTE_REV = src3.ROUTE_REV
                AND src.BUSINESS_UNIT = src3.BUSINESS_UNIT'
            ELSE ''
        END || '
        JOIN ' || grpTable || ' grp
        ON grp.ATTACHMENT_GRP = src.' || attchmentGrpColumn || '
            AND grp.BUSINESS_UNIT = src.BUSINESS_UNIT
            AND grp.R_STATUS = ''A''
        JOIN ' || critTable || ' crit
        ON crit.AT_SN = grp.AT_SN
            AND crit.AT_REV = grp.AT_REV
            AND crit.BUSINESS_UNIT = grp.BUSINESS_UNIT
            AND crit.DMSN > 0
    ) source
    ON (target.AT_SN = source.AT_SN
       AND target.MODULE_CODE = ''' || attachmentModule || '''
       AND target.BUSINESS_UNIT = source.BUSINESS_UNIT)
    WHEN MATCHED THEN
        UPDATE SET
            target.ORIGINATING_BUSINESS_UNIT = source.DMSN_BUSINESS_UNIT,
            target.WHERE_USED_MODULE = ''WO'',
            target.ATTACH_BAR_NAME = ''' || attachBarName || ''',
            target.PART_ASSET_NUM = source.PART_NUMBER,
            target.CRIT_TASK_SERIAL = source.CRIT_TASK_SERIAL,
            target.SEQ_SUPP_NUM = source.WORK_ORDER,
            target.OPERATION_CODE = source.OPERATION_CODE,
            target.PLAN_NUMBER = source.PLAN_NUMBER,
            target.PLAN_REVISION = source.PLAN_REVISION
        WHERE target.ATTACH_BAR_NAME IS NULL AND source.ROW_NUM = 1
    WHEN NOT MATCHED THEN
        INSERT (AT_SN, ATTACHMENT_GRP, BUSINESS_UNIT, ORIGINATING_BUSINESS_UNIT,
                MODULE_CODE, WHERE_USED_MODULE, ATTACH_BAR_NAME, DMSN,
                LINKED, DATE_REVISED, REVISED_BY,
                PART_ASSET_NUM, CRIT_TASK_SERIAL, PARAM_TYPE_CODE, SEQ_SUPP_NUM,
                OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION)
        VALUES (source.AT_SN, source.ATTACHMENT_GRP, source.BUSINESS_UNIT, source.DMSN_BUSINESS_UNIT,
                ''' || attachmentModule || ''', ''WO'', ''' || attachBarName || ''', source.DMSN,
                source.STORE_DOC, NVL(source.DATE_REVISED, SYSDATE), NVL(source.REVISED_BY, ''system''),
                source.PART_NUMBER, source.CRIT_TASK_SERIAL, NULL, source.WORK_ORDER,
                source.OPERATION_CODE, source.PLAN_NUMBER, source.PLAN_REVISION)
        WHERE source.ROW_NUM = 1
    ';
    BEGIN
        EXECUTE IMMEDIATE sqlStmt;
        EXCEPTION
                WHEN editionable_error THEN NULL;
    END;
END;
/

DECLARE 
    filename NVARCHAR2(10);
    res NUMBER;
BEGIN
	filename := 'o240913a';
	res := update_begin_step(filename, '10.18.5');
	IF res = 1 THEN
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

        EXECUTE IMMEDIATE 'ALTER TRIGGER DM_WHERE_USED_TRG ENABLE';

        EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED MODIFY OPERATION_CODE VARCHAR2(40)';

        EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED MODIFY SEQ_SUPP_NUM VARCHAR2(50)';

        -- MD > Work Order > Notes
        backfillDmWhereUsed(
            attachmentModule => 'G', 
            attachBarName => 'WO Notes', 
            sourceTable => 'G_WORK_ORDERS', 
            attchmentGrpColumn => 'ATTACHMENT_GRP', 
            dateRevisedColumn => 'DATE_MODIFIED_ROUTING', 
            revisedByColumn => 'WHO_MODIFIED_ROUTING'
        );

        -- SFE > Shop Floor > Shop Data > Operation Notes
        backfillDmWhereUsed(
            attachmentModule => 'G', 
            attachBarName => 'Operation Notes', 
            sourceTable => 'G_WORK_ORDER_OPERATION_STEPS', 
            attchmentGrpColumn => 'STEP_ORDER_ATTACHMENT_GRP', 
            dateRevisedColumn => 'DATE_MODIFIED_STEP', 
            revisedByColumn => 'WHO_MODIFIED_STEP'
        );

        -- SFE > Shop Floor > Shop Data > Action Item
        backfillDmWhereUsed(
            attachmentModule => 'SN', 
            attachBarName => 'Action Item', 
            sourceTable => 'ACTION_ITEM', 
            attchmentGrpColumn => 'ACTION_ITEM_ATTACHMENT_GRP', 
            dateRevisedColumn => 'DATE_REVISED', 
            revisedByColumn => 'REVISED_BY'
        );

        -- SFE > Shop Floor > Shop Data > Resolution
        backfillDmWhereUsed(
            attachmentModule => 'SN', 
            attachBarName => 'Resolution', 
            sourceTable => 'ACTION_ITEM', 
            attchmentGrpColumn => 'RESOLUTION_ATTACHMENT_GRP', 
            dateRevisedColumn => 'DATE_REVISED', 
            revisedByColumn => 'REVISED_BY'
        );

        EXECUTE IMMEDIATE 'ALTER TRIGGER DM_WHERE_USED_TRG DISABLE';
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	END IF;
END;
/

-- Drop the procedure after use
DECLARE
    procedure_not_exist EXCEPTION;
    PRAGMA EXCEPTION_INIT(procedure_not_exist, -4043);
BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE backfillDmWhereUsed';
EXCEPTION
    WHEN procedure_not_exist THEN
        NULL;
END;
/
EXIT;
