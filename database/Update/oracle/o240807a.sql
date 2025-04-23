/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/07/2024
   versions: 10.18.6
      issue: 2154142
       desc: 
            - Add WHERE_USED_MODULE column in the DM_WHERE_USED table.
            - Remove all records from the DM_WHERE_USED table.
            - Backfill the DM_WHERE_USED table.
*/

SET DEFINE OFF;

DECLARE	
	editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
-- Create the procedure to backfill the DM_WHERE_USED table
BEGIN
    EXECUTE IMMEDIATE q'[
    CREATE OR REPLACE PROCEDURE backfillDmWhereUsed(
        attachmentModule NVARCHAR2,
        whereUsedModule NVARCHAR2,
        attachBarName NVARCHAR2,
        sourceTable NVARCHAR2,
        attchmentGrpColumn NVARCHAR2,
        dateRevisedColumn NVARCHAR2 DEFAULT NULL,
        revisedByColumn NVARCHAR2 DEFAULT NULL,
        partAssetNumColumn NVARCHAR2 DEFAULT NULL,
        critTaskSerialColumn NVARCHAR2 DEFAULT NULL,
        paramTypeCodeValue NVARCHAR2 DEFAULT NULL,
        paramTypeCodeColumn NVARCHAR2 DEFAULT NULL,
        seqSuppNumColumn NVARCHAR2 DEFAULT NULL,
        operationCodeColumn NVARCHAR2 DEFAULT NULL,
        planNumberColumn NVARCHAR2 DEFAULT NULL,
        planRevisionColumn NVARCHAR2 DEFAULT NULL,
        revisionColumn NVARCHAR2 DEFAULT NULL,
        uniqueColumn NVARCHAR2 DEFAULT NULL,
        joinTable NVARCHAR2 DEFAULT NULL,
        joinCondition NVARCHAR2 DEFAULT NULL,
        whereCondition NVARCHAR2 DEFAULT NULL,
        useSrcTableForPartNum NVARCHAR2 DEFAULT 'N',
        useJoinTableForSeqNum NVARCHAR2 DEFAULT 'N',
        useJoinTableForRevInfo NVARCHAR2 DEFAULT 'N'
    ) AS
        critTable NVARCHAR2(40);
        grpTable NVARCHAR2(40);
        revTable NVARCHAR2(40) := 'src';
        sqlStmt CLOB;
    BEGIN
        critTable := attachmentModule || '_CRIT_ATTACH';
        grpTable := attachmentModule || '_GRP_TO_ATTACH';
        IF useJoinTableForRevInfo = 'Y' THEN revTable := 'src2';
        END IF;

        sqlStmt := '
        MERGE INTO DM_WHERE_USED target 
        USING (
            SELECT 
                grp.AT_SN, 
                grp.ATTACHMENT_GRP, 
                grp.BUSINESS_UNIT, 
                crit.DMSN_BUSINESS_UNIT, 
                crit.DMSN, 
                crit.STORE_DOC, ' || 
                CASE 
                    WHEN dateRevisedColumn IS NULL THEN 'NULL' 
                    ELSE revTable || '.' || dateRevisedColumn 
                END || ' AS DATE_REVISED, ' || 
                CASE 
                    WHEN revisedByColumn IS NULL THEN 'NULL' 
                    ELSE revTable || '.' || revisedByColumn 
                END || ' AS REVISED_BY, ' || 
                CASE 
                    WHEN partAssetNumColumn IS NULL THEN 'NULL' 
                    WHEN joinTable IS NOT NULL AND useSrcTableForPartNum = 'N' THEN 'src2.' || partAssetNumColumn 
                    ELSE 'src.' || partAssetNumColumn 
                END || ' AS PART_ASSET_NUM, ' || 
                CASE 
                    WHEN critTaskSerialColumn IS NULL THEN 'NULL' 
                    ELSE 'src.' || critTaskSerialColumn 
                END || ' AS CRIT_TASK_SERIAL, ' || 
                CASE 
                    WHEN paramTypeCodeValue IS NOT NULL THEN '''' || paramTypeCodeValue || '''' 
                    WHEN paramTypeCodeColumn IS NOT NULL THEN 'src.' ||  paramTypeCodeColumn 
                    ELSE 'NULL' 
                END || ' AS PARAM_TYPE_CODE, ' || 
                CASE 
                    WHEN seqSuppNumColumn IS NULL THEN 'NULL' 
                    WHEN joinTable IS NOT NULL AND useJoinTableForSeqNum = 'Y' THEN 'src2.' || seqSuppNumColumn 
                    ELSE 'src.' || seqSuppNumColumn 
                END || ' AS SEQ_SUPP_NUM, ' || 
                CASE 
                    WHEN operationCodeColumn IS NULL THEN 'NULL' 
                    ELSE 'src.' || operationCodeColumn 
                END || ' AS OPERATION_CODE, ' || 
                CASE 
                    WHEN planNumberColumn IS NULL THEN 'NULL' 
                    WHEN joinTable IS NOT NULL THEN 'src2.' || planNumberColumn 
                END || ' AS PLAN_NUMBER, ' || 
                CASE 
                    WHEN planRevisionColumn IS NULL THEN 'NULL' 
                    WHEN joinTable IS NOT NULL THEN 'src2.' || planRevisionColumn 
                END || ' AS PLAN_REVISION, 
                ROW_NUMBER() OVER (
                    PARTITION BY grp.AT_SN, grp.BUSINESS_UNIT 
                    ORDER BY ' || 
                    CASE 
                        WHEN dateRevisedColumn IS NULL THEN 'grp.AT_SN' 
                        ELSE revTable || '.' || dateRevisedColumn || ' DESC' 
                    END || '
                ) AS ROW_NUM 
            FROM ' || sourceTable || ' src ' || 
            CASE 
                WHEN joinTable IS NULL THEN '' 
                ELSE 'JOIN ' || joinTable || ' src2 
                    ON ' || joinCondition || ' 
                    AND src.BUSINESS_UNIT = src2.BUSINESS_UNIT ' 
            END || 
            'JOIN ' || grpTable || ' grp 
                ON grp.ATTACHMENT_GRP = src.' || attchmentGrpColumn || ' 
                    AND ' || 
                    CASE 
                        WHEN sourceTable = 'G_SETUP' THEN 'grp.BUSINESS_UNIT = ''???'' '
                        ELSE 'grp.BUSINESS_UNIT = src.BUSINESS_UNIT '
                    END || 
                    'AND grp.R_STATUS = ''A'' 
            JOIN ' || critTable || ' crit 
                ON crit.AT_SN = grp.AT_SN 
                    AND crit.AT_REV = grp.AT_REV 
                    AND crit.BUSINESS_UNIT = grp.BUSINESS_UNIT 
                    AND crit.DMSN > 0 
            WHERE ' || 
            CASE 
                WHEN whereCondition IS NULL THEN '1 = 1 ' 
                ELSE whereCondition 
            END || 
            CASE 
                WHEN revisionColumn IS NULL THEN '' 
                ELSE 'AND src.' || revisionColumn || '= 
                    (SELECT MAX(subSrc.' || revisionColumn || ') 
                    FROM ' || sourceTable || ' subSrc 
                    WHERE src.BUSINESS_UNIT = subSrc.BUSINESS_UNIT ' || 
                    CASE 
                        WHEN uniqueColumn IS NULL THEN ') ' 
                        ELSE 'AND subSrc.' || uniqueColumn || '= src.' || uniqueColumn || ') ' 
                    END
            END || '
        ) source 
        ON (target.AT_SN = source.AT_SN 
            AND target.MODULE_CODE = ''' || attachmentModule || ''' 
            AND target.BUSINESS_UNIT = source.BUSINESS_UNIT) 
        WHEN NOT MATCHED THEN 
            INSERT (AT_SN, ATTACHMENT_GRP, BUSINESS_UNIT, ORIGINATING_BUSINESS_UNIT, 
                    MODULE_CODE, WHERE_USED_MODULE, ATTACH_BAR_NAME, 
                    DMSN, LINKED, DATE_REVISED, REVISED_BY, 
                    PART_ASSET_NUM, CRIT_TASK_SERIAL, PARAM_TYPE_CODE, SEQ_SUPP_NUM, 
                    OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION) 
            VALUES (source.AT_SN, source.ATTACHMENT_GRP, source.BUSINESS_UNIT, source.DMSN_BUSINESS_UNIT, 
                    ''' || attachmentModule || ''', ''' || whereUsedModule || ''', ''' || attachBarName || ''', 
                    source.DMSN, source.STORE_DOC, NVL(source.DATE_REVISED, SYSDATE), NVL(source.REVISED_BY, ''system''), 
                    source.PART_ASSET_NUM, source.CRIT_TASK_SERIAL, source.PARAM_TYPE_CODE, source.SEQ_SUPP_NUM, 
                    source.OPERATION_CODE, source.PLAN_NUMBER, source.PLAN_REVISION) 
            WHERE source.ROW_NUM = 1
        ';
        EXECUTE IMMEDIATE sqlStmt;
    END; ]'; 
 	EXCEPTION
	WHEN editionable_error THEN NULL;
END;   
/

DECLARE 
    filename NVARCHAR2(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o240807a';
	res := update_begin_step(filename, '10.18.6');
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
		
        BEGIN
            EXECUTE IMMEDIATE 'DELETE FROM DM_WHERE_USED';
            
            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD WHERE_USED_MODULE VARCHAR2(10 CHAR)';
            EXCEPTION
                WHEN column_exists THEN NULL;
            END;

            Execute Immediate 'ALTER TRIGGER DM_WHERE_USED_TRG ENABLE';

            -- APQ > APQ Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Type Comments', 
                sourceTable => 'APQ_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                paramTypeCodeColumn => 'TYPE'
            );

            -- APQ > Adv Product Quality > Processing > Comments
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Comments', 
                sourceTable => 'APQ_RECORD', 
                attchmentGrpColumn => 'PROCESSING_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                seqSuppNumColumn => 'APQSN'
            );

            -- APQ > Adv Product Quality > Processing > Risk Assessment Comments
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Risk Assessment Comments', 
                sourceTable => 'APQ_RECORD', 
                attchmentGrpColumn => 'RISK_ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                seqSuppNumColumn => 'APQSN'
            );

            -- APQ > Adv Product Quality > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'APQ_RECORD', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                seqSuppNumColumn => 'APQSN'
            );

            -- APQ > Adv Product Quality > Closure > Comments
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'APQ_RECORD', 
                attchmentGrpColumn => 'CLOSURE_ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                seqSuppNumColumn => 'APQSN'
            );

            -- APQ > Adv Product Quality > Task Plan > Task Description
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Task Description', 
                sourceTable => 'APQ_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'APQSN', 
                joinTable => 'APQ_RECORD', 
                joinCondition => 'src.APQSN = src2.APQSN'
            );

            -- APQ > Adv Product Quality > Task Plan > Results/Action Taken
            backfillDmWhereUsed(
                attachmentModule => 'APQ', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Results/Action Taken', 
                sourceTable => 'APQ_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_RESULT', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'APQ_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'APQSN', 
                joinTable => 'APQ_RECORD', 
                joinCondition => 'src.APQSN = src2.APQSN'
            );

            -- APQ > Task Code > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_CODE', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                whereCondition => 'src.APPLIES_TO_APQ = ''T''');

            -- APQ > Task Plan Template > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'APQ', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_PLAN_TEMPLATE_LOWER', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                joinTable => 'G_TASK_PLAN_TEMPLATE_UPPER', 
                joinCondition => 'src.TEMPLATE_ULSN = src2.TEMPLATE_ULSN', 
                whereCondition => 'src2.APPLIES_TO_APQ = ''T''');
            
            -- CM > CM Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Type Comments', 
                sourceTable => 'CM_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                paramTypeCodeColumn => 'TYPE'
            );

            -- CM > Change Management > Processing > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Comments', 
                sourceTable => 'CM_RECORD', 
                attchmentGrpColumn => 'PROCESSING_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                seqSuppNumColumn => 'CMSN'
            );

            -- CM > Change Management > Processing > Change Description
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Change Description', 
                sourceTable => 'CM_RECORD', 
                attchmentGrpColumn => 'CHANGE_DESC_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                seqSuppNumColumn => 'CMSN'
            );

            -- CM > Change Management > Processing > Reason For Change
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Reason For Change', 
                sourceTable => 'CM_RECORD', 
                attchmentGrpColumn => 'REASON_CHANGE_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                seqSuppNumColumn => 'CMSN'
            );

            -- CM > Change Management > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'CM_RECORD', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                seqSuppNumColumn => 'CMSN'
            );

            -- CM > Change Management > Closure > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'CM_RECORD', 
                attchmentGrpColumn => 'CLOSURE_ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                seqSuppNumColumn => 'CMSN'
            );

            -- CM > Change Management > Task Plan > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'CM_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'CMSN', 
                joinTable => 'CM_RECORD', 
                joinCondition => 'src.CMSN = src2.CMSN'
            );

            -- CM > Change Management > Task Plan > Results/Action Taken
            backfillDmWhereUsed(
                attachmentModule => 'CM', 
                whereUsedModule => 'CM', 
                attachBarName => 'Results/Action Taken', 
                sourceTable => 'CM_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_RESULT', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'CM_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'CMSN', 
                joinTable => 'CM_RECORD', 
                joinCondition => 'src.CMSN = src2.CMSN'
            );

            -- CM > Task Code > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'CM', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_CODE', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                whereCondition => 'src.APPLIES_TO_CM = ''T'''
            );

            -- CM > Task Plan Template > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'CM', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_PLAN_TEMPLATE_LOWER', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                joinTable => 'G_TASK_PLAN_TEMPLATE_UPPER', 
                joinCondition => 'src.TEMPLATE_ULSN = src2.TEMPLATE_ULSN', 
                whereCondition => 'src2.APPLIES_TO_CM = ''T'''
            );
            
            -- DM > DM Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'DM', 
                whereUsedModule => 'DM', 
                attachBarName => 'Type Comments', 
                sourceTable => 'DM_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeColumn => 'DM_TYPE_CODE'
            );

            -- DM > Document Management > Evaluation > Comments
            backfillDmWhereUsed(
                attachmentModule => 'DM', 
                whereUsedModule => 'DM', 
                attachBarName => 'Evaluation Comments', 
                sourceTable => 'DM_DOCUMENT', 
                attchmentGrpColumn => 'ATTACH_GRP_EVAL', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                seqSuppNumColumn => 'DMSN'
            );

            -- DM > Document Management > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'DM', 
                whereUsedModule => 'DM', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'DM_DOCUMENT', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                seqSuppNumColumn => 'DMSN'
            );

            -- DM > Document Management > Release > Comments
            backfillDmWhereUsed(
                attachmentModule => 'DM', 
                whereUsedModule => 'DM', 
                attachBarName => 'Release Comments', 
                sourceTable => 'DM_DOCUMENT', 
                attchmentGrpColumn => 'ATTACH_GRP_REL', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                seqSuppNumColumn => 'DMSN'
            );

            -- DM > Document Management > Task Plan > Disposition Task Instruction
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'DM', 
                attachBarName => 'Disposition Task Instructions', 
                sourceTable => 'G_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'SN'
            );

            -- DM > Document Management > Task Plan > Results
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'DM', 
                attachBarName => 'Task Plan Results', 
                sourceTable => 'G_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_RESULT', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'SN'
            );

            -- DM > Task Code > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'DM', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_CODE', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                whereCondition => 'src.APPLIES_TO_DM = ''T'''
            );

            -- DM > Task Plan Template > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'DM', 
                attachBarName => 'Task Instructions', 
                sourceTable => 'G_TASK_PLAN_TEMPLATE_LOWER', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE', 
                joinTable => 'G_TASK_PLAN_TEMPLATE_UPPER', 
                joinCondition => 'src.TEMPLATE_ULSN = src2.TEMPLATE_ULSN', 
                whereCondition => 'src2.APPLIES_TO_DM = ''T'''
            );

            -- IP > IP Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Type Comments', 
                sourceTable => 'IP_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeColumn => 'TYPE_CODE', 
                revisionColumn => 'TYPE_REV', 
                uniqueColumn => 'TYPE_CODE'
            );
            
            -- IP > Global Product Parameters  > Comments
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Global Comments', 
                sourceTable => 'IP_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'IP Global', 
                revisionColumn => 'IPSETUP_SN'
            );

            -- IP > Specific Criteria > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'IP_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- IP > Specific Criteria > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'IP_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- IP > Common Criteria > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'IP_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- IP > Common Criteria > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'IP_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- IP > In-Process Inspection > Inspection > Instructions
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Inserted Criteria Instructions', 
                sourceTable => 'IP_RESULT', 
                attchmentGrpColumn => 'INST_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PART_NUMBER', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'IPSN', 
                joinTable => 'IP_RECORD', 
                joinCondition => 'src.IPSN = src2.IPSN'
            );

            -- IP > In-Process Inspection > Inspection > Result Remarks
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Result Remarks', 
                sourceTable => 'IP_RESULT', 
                attchmentGrpColumn => 'RESULT_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PART_NUMBER', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'IPSN', 
                joinTable => 'IP_RECORD', 
                joinCondition => 'src.IPSN = src2.IPSN'
            );

            -- IP > In-Process Inspection > Result > Inspector Remarks
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Inspector Remarks', 
                sourceTable => 'IP_RECORD', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'IPSN'
            );

            -- IP > First Article Inspection
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'IP', 
                attachBarName => 'Scope of First Article Inspection', 
                sourceTable => 'IP_FIRST_RECEIPT', 
                attchmentGrpColumn => 'FAI_SCOPE_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'IPSN'
            );
        
            -- NC > NC Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Type Comments', 
                sourceTable => 'NC_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REV_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                paramTypeCodeColumn => 'TYPE_CODE'
            );
            
            -- NC > Standard Closure > Comments
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'G_STANDARD_CLOSURE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                paramTypeCodeColumn => 'SHORT_DESC'
            );
            
            -- NC > Standard Closure > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'G_STANDARD_CLOSURE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                paramTypeCodeColumn => 'SHORT_DESC'
            );
            
            -- NC > Standard Disposition > Comments
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Standard Disposition Comments', 
                sourceTable => 'G_STANDARD_DISP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                paramTypeCodeColumn => 'SHORT_DESC'
            );
            
            -- NC > Standard Disposition > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'G_STANDARD_DISP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                paramTypeCodeColumn => 'SHORT_DESC'
            );

            -- NC > Task Code > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Task Code Comments', 
                sourceTable => 'NC_TASK_CODE', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY', 
                critTaskSerialColumn => 'TASK_CODE'
            );

            -- NC > Task Plan Template > Task Instructions
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Corrective Action/Preventive Action Description', 
                sourceTable => 'NC_TASK_PLAN_TEMPLATE_LOWER', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'TASK_CODE'
            );

            -- NC > Nonconformance > Task Plan > Disposition Task Instruction
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Disposition Task Instruction', 
                sourceTable => 'NC_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'NC_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Task Plan > Results
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Task Plan Results', 
                sourceTable => 'NC_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_RESULT', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'NC_PN', 
                critTaskSerialColumn => 'TASK_CODE', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'NONCONFORM', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN'
            );

            -- NC > Nonconformance > Discrepancy > Nonconformance Description
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Nonconformance Description', 
                sourceTable => 'NCLINE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Discrepancy > Investigation
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Discrepancy Investigation', 
                sourceTable => 'NCLINE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_INVESTIGATION', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Disposition > Instruction
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Instruction', 
                sourceTable => 'NCLINE_D', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Disposition > Investigation
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Disposition Investigation', 
                sourceTable => 'NCLINE_D', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_INVESTIGATION', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Cause Description
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Cause Description', 
                sourceTable => 'NCLINE_C', 
                attchmentGrpColumn => 'ATTACH_GRP_CAUSE', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Corrective Action Description
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Corrective Action Description', 
                sourceTable => 'NCLINE_C', 
                attchmentGrpColumn => 'ATTACH_GRP_CA', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Closure > Comments
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'NCLINE_CLS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'NDATE', 
                revisedByColumn => 'LOGINID', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Disposition Manager > Action Needed
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Action Needed', 
                sourceTable => 'NC_DISP_MANAGER', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_ACTION_NEEDED', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );

            -- NC > Nonconformance > Disposition Manager > Action Taken
            backfillDmWhereUsed(
                attachmentModule => 'NC', 
                whereUsedModule => 'NC', 
                attachBarName => 'Action Taken', 
                sourceTable => 'NC_DISP_MANAGER', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_ACTION_TAKEN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'NC_PN', 
                seqSuppNumColumn => 'NCSN', 
                joinTable => 'NONCONFORM', 
                joinCondition => 'src.NCSN = src2.NCSN'
            );
        
            -- SPC > SPC Parameters > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'SPC(CA)', 
                attachBarName => 'SPC Parameter Comments', 
                sourceTable => 'SPC_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'SPC', 
                revisionColumn => 'SPCSETUP_SN'
            );
        
            -- SN > SN Parameters > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'Parameter Comments', 
                sourceTable => 'SN_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'SN', 
                revisionColumn => 'SNSETUP_SN'
            );
            
            -- SN > Internal/Customer Serial Number Relation > Comments
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'SN', 
                attachBarName => 'Internal/Customer SN Comments', 
                sourceTable => 'G_SERIAL_ASSIGN', 
                attchmentGrpColumn => 'CUST_SN_ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                critTaskSerialColumn => 'SERIALNUM'
            );
            
            -- SN > Test & Inspection > Result Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'Test & Insp Result Comments', 
                sourceTable => 'SN_TRANS_HIST', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER'
            );
            
            -- SN > Traceable BOM (Upper Level) > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'BOM Upper Level Comments', 
                sourceTable => 'SN_BOM_UPPER', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'UL_PART_NUMBER', 
                revisionColumn => 'UL_REV', 
                uniqueColumn => 'ULSN'
            );
            
            -- SN > Traceable BOM (Lower Level) > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'BOM Lower Level Comments', 
                sourceTable => 'SN_BOM_LOWER', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                partAssetNumColumn => 'LL_PART_NUMBER', 
                revisedByColumn => 'WHO_MODIFIED', 
                revisionColumn => 'UL_REV', 
                uniqueColumn => 'LLSN', 
                joinTable => 'SN_BOM_UPPER', 
                joinCondition => 'src.LL_ULSN = src2.ULSN AND src.UL_REV = src2.UL_REV', 
                useSrcTableForPartNum => 'Y', 
                useJoinTableForRevInfo => 'Y'
            );
            
            -- SN > Traceable Configuration (Upper Level) > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'Upper Level Comments', 
                sourceTable => 'SN_UPPER_LEVEL', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'UL_PART_NUMBER', 
                revisionColumn => 'UL_REV', 
                uniqueColumn => 'ULSN'
            );
            
            -- SN > Traceable Configuration (Lower Level) > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'Lower Level Comments', 
                sourceTable => 'SN_LOWER_LEVEL', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'LL_PART_NUMBER', 
                revisionColumn => 'UL_REV', 
                uniqueColumn => 'LLSN'
            );

            -- SN > Specific Instructions
            backfillDmWhereUsed(
                attachmentModule => 'SN', 
                whereUsedModule => 'SN', 
                attachBarName => 'Instruction', 
                sourceTable => 'SN_SPEC_INSTRUCTIONS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'SPEC_INST_SN', 
                operationCodeColumn => 'OPERATION_CODE', 
                planNumberColumn => 'PLAN_NUMBER', 
                planRevisionColumn => 'PLAN_REVISION', 
                joinTable => 'SN_SPEC_INSTRUCTIONS_EXT', 
                joinCondition => 'src.SN_SPEC_INSTRUCTIONS_PK = src2.SN_SPEC_INSTRUCTIONS_PK', 
                useSrcTableForPartNum => 'Y'
            );
		
            -- RSK > Risk Management > Processing > Comments
            backfillDmWhereUsed(
                attachmentModule => 'RSK', 
                whereUsedModule => 'RSK', 
                attachBarName => 'Processing Comments', 
                sourceTable => 'RSK_RECORD', 
                attchmentGrpColumn => 'PROCESSING_ATTACH_GRP', 
                partAssetNumColumn => 'RSK_PN', 
                seqSuppNumColumn => 'RSKSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED'                              
            );

            -- RSK > Risk Management > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'RSK', 
                whereUsedModule => 'RSK', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'RSK_RECORD', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                partAssetNumColumn => 'RSK_PN', 
                seqSuppNumColumn => 'RSKSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- RSK > Risk Management > Closure > Closure Comments
            backfillDmWhereUsed(
                attachmentModule => 'RSK', 
                whereUsedModule => 'RSK', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'RSK_RECORD', 
                attchmentGrpColumn => 'CLOSURE_ATTACHMENT_GRP', 
                partAssetNumColumn => 'RSK_PN', 
                seqSuppNumColumn => 'RSKSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- RSK > RSK Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'RSK', 
                whereUsedModule => 'RSK', 
                attachBarName => 'Type Comments', 
                sourceTable => 'RSK_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                paramTypeCodeColumn => 'TYPE'
            );

            -- FME > Failure Mode & Effects  > Processing 
            bacKfillDmWhereUsed(
                attachmentModule => 'FME', 
                whereUsedModule => 'FME', 
                attachBarName => 'Processing Comments', 
                sourceTable => 'FME_RECORD', 
                attchmentGrpColumn => 'PROCESSING_ATTACH_GRP', 
                partAssetNumColumn => 'FME_PN', 
                seqSuppNumColumn => 'FMESN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
                
            );

            -- FME > Failure Mode & Effects > Approval
            backfillDmWhereUsed(
                attachmentModule => 'FME', 
                whereUsedModule => 'FME', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'FME_RECORD', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                partAssetNumColumn => 'FME_PN', 
                seqSuppNumColumn => 'FMESN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            --FME > Failure Mode & Effects > Closure
            backfillDmWhereUsed(
                attachmentModule => 'FME', 
                whereUsedModule => 'FME', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'FME_RECORD', 
                attchmentGrpColumn => 'CLOSURE_ATTACHMENT_GRP', 
                partAssetNumColumn => 'FME_PN', 
                seqSuppNumColumn => 'FMESN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- FME > FME Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'FME', 
                whereUsedModule => 'FME', 
                attachBarName => 'Type Comments', 
                sourceTable => 'FME_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                paramTypeCodeColumn => 'TYPE'
            );

            -- CH > Process> Complaint Handling > Product/Complaint > Product/Complaint Comments
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Product/Complaint Comments', 
                sourceTable => 'CH_PRODUCT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- CH> Process> Complaint Handling > Product/Complaint > Event / Problem Description
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Event / Problem Description', 
                sourceTable => 'CH_COMPLAINT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Evaluation > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Evaluation Comments', 
                sourceTable => 'CH_EVALUATION', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Cause/Corrective Action > Corrective Action Description
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Corrective Action Description', 
                sourceTable => 'CH_CCA', 
                attchmentGrpColumn => 'ATTACH_GRP_CORR', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Cause/Corrective Action > Preventive Action Description
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Preventive Action Description', 
                sourceTable => 'CH_CCA', 
                attchmentGrpColumn => 'ATTACH_GRP_PREV', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Cause/Corrective Action > Cause Description
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Cause Description', 
                sourceTable => 'CH_CCA', 
                attchmentGrpColumn => 'ATTACH_GRP_CAUSE', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'CH_IDENTIFICATION', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- CH> Process> Complaint Handling > Closure > Closure Comments
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'CH_CLOSURE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CHSN',
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

             -- CH > CH Type > Comments > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CH', 
                whereUsedModule => 'CH', 
                attachBarName => 'Type Comments', 
                sourceTable => 'CH_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'WHO_MODIFIED' 
            );

            -- TM > Class Scheduling > Class > Instructor Comments
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Instructor Comments', 
                sourceTable => 'TM_TRAINING_CLASS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP2', 
                seqSuppNumColumn => 'TRAINING_CLASS_SN', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- TM > Class Scheduling > Class > Class Purpose
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Class Purpose', 
                sourceTable => 'TM_TRAINING_CLASS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'TRAINING_CLASS_SN', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- TM > Personnel to Skill > Skill Relation > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Personnel to Skill Comments', 
                sourceTable => 'G_SKILLS_TO_EMP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'LOGINID', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED',
                partAssetNumColumn => 'SKILL_LEVEL'
            );

            -- TM > Skill Level  > Comments
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'TM', 
                attachBarName => 'Skill Level Comments', 
                sourceTable => 'G_INSP_SKILL_LEVEL', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                partAssetNumColumn => 'SKILL_LEVEL', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- TM > Skill Level > Skill Training > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Skill Level Training Comments', 
                sourceTable => 'G_INSP_SKILL_LEVEL', 
                attchmentGrpColumn => 'ATTACHMENT_GRP2', 
                partAssetNumColumn => 'SKILL_LEVEL', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- TM > Course Template > Course Purpose
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Course Purpose', 
                sourceTable => 'TM_COURSE_TEMPLATES', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'COURSE_ID', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- TM > Parameters > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Parameters Comments', 
                sourceTable => 'TM_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP',  
                dateRevisedColumn => 'REVISION_DATE',
                revisedByColumn => 'REVISED_BY',
                revisionColumn => 'TMSETUP_SN'
            );

            -- TM > Class Scheduling > Class Scheduling
            backfillDmWhereUsed(
                attachmentModule => 'TM', 
                whereUsedModule => 'TM', 
                attachBarName => 'Class Schedule Comments', 
                sourceTable => 'TM_CLASS_SCHEDULE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP',  
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED',
                seqSuppNumColumn => 'TRAINING_CLASS_SN'
            );

            -- CA > Corrective Action > Discrepancy > Discrepancy Description
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Discrepancy Description', 
                sourceTable => 'CALINE_D', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action > Discrepancy > ERA Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'ERA Comments', 
                sourceTable => 'CALINE_D', 
                attchmentGrpColumn => 'ERA_ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action > Discrepancy > Containment Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Containment Comments', 
                sourceTable => 'CALINE_D', 
                attchmentGrpColumn => 'CONTAIN_ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action > Discrepancy > Risk Assessment Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Risk Assessment Comments', 
                sourceTable => 'CALINE_D', 
                attchmentGrpColumn => 'RISK_ATTACHMENT_GRP', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action > Cause Corrective/Action > Root Cause Analysis  
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Root Cause Analysis', 
                sourceTable => 'CALINE_CA_CO', 
                attchmentGrpColumn => 'ATTACH_GRP_CAUSE', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action >  Cause Corrective/Action > Corrective Action Description 
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Corrective Action Description', 
                sourceTable => 'CALINE_CA_CO', 
                attchmentGrpColumn => 'ATTACH_GRP_CA', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action >  Cause Corrective/Action > Preventive Action Description
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Preventive Action Description', 
                sourceTable => 'CALINE_CA_CO', 
                attchmentGrpColumn => 'ATTACH_GRP_PA', 
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action >  Cause Corrective/Action > Task Plan > Follow Up Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Follow Up Comments', 
                sourceTable => 'CA_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_FOLLOWUP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn => 'CORRECT_CODE',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action >  Cause Corrective/Action > Task Plan > Corrective Action/Preventive Action Description
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Corrective Action/Preventive Action', 
                sourceTable => 'CA_TASK_PLAN', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn => 'CORRECT_CODE',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN'
            );

            -- CA > Corrective Action >  Approval > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Approval Comments', 
                sourceTable => 'CORRECT', 
                attchmentGrpColumn => 'ATTACH_GRP_APPR', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN' 
            );

            -- CA > Corrective Action >  Follow Up > Follow Up Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Follow Up Comments', 
                sourceTable => 'CORRECT', 
                attchmentGrpColumn => 'ATTACH_GRP_FLW', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN' 
            );
            
            -- CA> CA Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Type Comments', 
                sourceTable => 'CA_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REV_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                paramTypeCodeColumn => 'TYPE'
            );

            -- CA > Corrective Action >  Closure > Closure Comment
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Closure Comments', 
                sourceTable => 'CALINE_CLS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISED_DATE', 
                revisedByColumn => 'REVISED_BY',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN',
                joinTable => 'CORRECT', 
                joinCondition => 'src.CASN = src2.CASN' 
            );

            -- CA > Corrective Action >  Closure > Effectiveness Comment
            backfillDmWhereUsed(
                attachmentModule => 'CA', 
                whereUsedModule => 'CA', 
                attachBarName => 'Effectiveness Comments', 
                sourceTable => 'CORRECT', 
                attchmentGrpColumn => 'EFFECT_ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED',
                seqSuppNumColumn => 'CASN',
                partAssetNumColumn => 'CA_PN' 
            );

            -- CA > Task Plan Template
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'CA', 
                attachBarName => 'Corrective Action/Preventive Action', 
                sourceTable =>'CA_TASK_PLAN_TEMPLATE_LOWER', 
                attchmentGrpColumn => 'ATTACH_GRP_TASK_PLAN',  
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn =>'WHO_MODIFIED',
                critTaskSerialColumn => 'CORRECT_CODE'
            );

            -- AM > AM Results > Results
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Results', 
                sourceTable => 'AM_RESULT', 
                attchmentGrpColumn => 'RESULT_ATTACHMENT_GRP', 
                critTaskSerialColumn =>'CRIT_CODE',
                seqSuppNumColumn => 'AMSN', 
                dateRevisedColumn => 'REVISION_DATE',
                revisedByColumn => 'WHO_MODIFIED'
            );

            -- AM > AM Results > Auditor's Remarks
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Auditor''''s Remarks', 
                sourceTable => 'AM_RECORD', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'AMSN', 
                dateRevisedColumn => 'DATE_MODIFIED',
                revisedByColumn => 'WHO_MODIFIED'
            );
            
            -- AM > Specific Criteria > Criteria Instruction
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'AM_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn =>'CRIT_CODE',
                revisionColumn => 'CRIT_REV', 
                uniqueColumn => 'CRIT_SN'

            );
            
            --AM > Common Criteria > Criteria Instruction
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'AM_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn =>'CRIT_CODE',
                revisionColumn => 'CRIT_REV', 
                uniqueColumn => 'CRIT_SN'

            );

            --AM > Common Criteria > Criteria DM Template
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Criteria DM Template', 
                sourceTable => 'AM_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn =>'CRIT_CODE',
                revisionColumn => 'CRIT_REV', 
                uniqueColumn => 'CRIT_SN'

            );

            --AM > Specific Criteria > Criteria DM Template
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'Criteria DM Template', 
                sourceTable => 'AM_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                critTaskSerialColumn =>'CRIT_CODE',
                revisionColumn => 'CRIT_REV', 
                uniqueColumn => 'CRIT_SN'

            );

            -- AM > AM Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'AM', 
                whereUsedModule => 'AM', 
                attachBarName => 'AM Type Comments', 
                sourceTable => 'AM_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REV_DATE', 
                revisedByColumn => 'WHO_MODIFIED',
                paramTypeCodeColumn => 'AUDIT_TYPE_CODE',
                revisionColumn => 'TYPE_REV', 
                uniqueColumn => 'AUDIT_TYPE_CODE'
            );
    
            -- GT > GT Type > Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Type Comments', 
                sourceTable => 'GT_TYPE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REV_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                paramTypeCodeColumn => 'GTYPE'
            );
            
            -- GT > Asset Repair > Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Asset Repair Comments', 
                sourceTable => 'GT_REPAIR', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY', 
                partAssetNumColumn => 'TOOL_NUM', 
                joinTable => 'GT_REPAIR_EXT', 
                joinCondition => 'src.REPAIR_SN = src2.REPAIR_SN', 
                useSrcTableForPartNum => 'Y', 
                useJoinTableForRevInfo => 'Y'
            );

            -- GT > Consumable Item > Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Consumable Item Comments', 
                sourceTable => 'GT_CONSUMABLES', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'ITEM_NUMBER'
            );

            -- GT > Consumable Inventory > Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Consumable Inventory Comments', 
                sourceTable => 'GT_INVENTORY', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'ITEM_NUMBER'
            );

            -- GT > Default Calibration > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'IP', 
                whereUsedModule => 'GT', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'GT_CAL_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE', 
                whereCondition => 'src.TOOL_NUM = ''DFLT'''
            );

            -- GT > Specific Calibration > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'GT_CAL_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- GT > Specific Calibration > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'GT_CAL_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE', 
                whereCondition => 'src.TOOL_NUM != ''DFLT'''
            );

            -- GT > Common Calibration > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'GT_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- GT > Common Calibration > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'GT_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- GT > GT Mater > Identification > Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Identification Comments', 
                sourceTable => 'GT_MASTER', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'TOOL_NUM'
            );

            -- GT > GT Mater > Asset Status > Asset Limitation Comments
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Asset Limitation Comments', 
                sourceTable => 'GT_MASTER', 
                attchmentGrpColumn => 'TOOL_LIMITATION_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'TOOL_NUM'
            );

            -- GT > GT Process > Calibration Criteria > Instructions
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Inserted Criteria Instructions', 
                sourceTable => 'GT_CAL_RESULT', 
                attchmentGrpColumn => 'INST_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'TOOL_NUM', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'GTSN', 
                joinTable => 'GT_CAL_RECORD', 
                joinCondition => 'src.GTSN = src2.GTSN'
            );

            -- GT > GT Process > Calibration Criteria > Result Remarks
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Result Remarks', 
                sourceTable => 'GT_CAL_RESULT', 
                attchmentGrpColumn => 'RESULT_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'TOOL_NUM', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'GTSN', 
                joinTable => 'GT_CAL_RECORD', 
                joinCondition => 'src.GTSN = src2.GTSN'
            );

            -- GT > GT Process > Calibration Results > Inspector's Remarks
            backfillDmWhereUsed(
                attachmentModule => 'GT', 
                whereUsedModule => 'GT', 
                attachBarName => 'Inspector''''s Remarks', 
                sourceTable => 'GT_CAL_RECORD', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'TOOL_NUM', 
                seqSuppNumColumn => 'GTSN'
            );

            -- AC > Message of the Day
            backfillDmWhereUsed(
                attachmentModule => 'G', 
                whereUsedModule => 'AC', 
                attachBarName => 'Message of the Day', 
                sourceTable => 'G_MOTD', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'MOTD_TITLE'
            );

            -- AC > Global Product Parameters > Comments
            backfillDmWhereUsed(
                attachmentModule => 'AC', 
                whereUsedModule => 'AC', 
                attachBarName => 'Global Comments', 
                sourceTable => 'G_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY'
            );

            -- AC > Business Units > Home Screen Comments
            backfillDmWhereUsed(
                attachmentModule => 'AC', 
                whereUsedModule => 'AC', 
                attachBarName => 'Home Screen Comments', 
                sourceTable => 'G_BUSINESS_UNIT', 
                attchmentGrpColumn => 'ATTACH_GRP_COMMENTS', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY'
            );

            -- AC > Export License
            backfillDmWhereUsed(
                attachmentModule => 'AC', 
                whereUsedModule => 'AC', 
                attachBarName => 'Export License', 
                sourceTable => 'AC_EXPORT_LICENSE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                seqSuppNumColumn => 'EXPORT_LICENSE'
            );

            -- TCM > TCM Parameters > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TCM', 
                whereUsedModule => 'TCM', 
                attachBarName => 'Parameters Comments', 
                sourceTable => 'TCM_SETUP', 
                attchmentGrpColumn => 'COMMENTS_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY'
            );

            -- TCM > Inventory Master > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TCM', 
                whereUsedModule => 'TCM', 
                attachBarName => 'Inventory Master Comments', 
                sourceTable => 'TCM_INVENTORY', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'INVENTORY_ITEM_NUMBER'
            );

            -- TCM > Inventory Master > Requal/Mass Update > Comments
            backfillDmWhereUsed(
                attachmentModule => 'TCM', 
                whereUsedModule => 'TCM', 
                attachBarName => 'Requal/Mass Update Comments', 
                sourceTable => 'TCM_INVENTORY_REQUALIFICATION', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_OF_REQUALIFICATION', 
                revisedByColumn => 'REQUALIFIED_BY', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'INVENTORY_ITEM_NUMBER', 
                joinTable => 'TCM_INVENTORY', 
                joinCondition => 'src.TCM_INVENTORY_PK = src2.TCM_INVENTORY_PK',
                useJoinTableForSeqNum => 'Y'
            );

            -- TCM > View Allocations > Change Comments
            backfillDmWhereUsed(
                attachmentModule => 'TCM', 
                whereUsedModule => 'TCM', 
                attachBarName => 'Change Comments', 
                sourceTable => 'IM_MATERIAL_ALLOCATION', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'INVENTORY_ITEM_NUMBER', 
                joinTable => 'TCM_TRANSACTION', 
                joinCondition => 'src.TRANSACTION_SN = src2.TRANSACTION_SN'
            );
    
            -- RI > RI Parameters  > Comments
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Parameter Comments', 
                sourceTable => 'RI_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'RI Parameters', 
                revisionColumn => 'RISETUP_SN'
            );
            
            -- RI > Clause
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Clause ID', 
                sourceTable => 'G_CLAUSE_CODE', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'Clause ID'
            );

            -- RI > Default/Specific Criteria > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'RI_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- RI > Default/Specific Criteria > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'RI_CRITERIA', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- RI > Common Criteria > Criteria Instructions
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Criteria Instructions', 
                sourceTable => 'RI_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- RI > Common Criteria > DM Template Toolbar
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'DM Template Toolbar', 
                sourceTable => 'RI_COMM_CRIT', 
                attchmentGrpColumn => 'ATTACHMENT_GRP_TEMPLATE', 
                dateRevisedColumn => 'CRIT_DATE', 
                revisedByColumn => 'WHO_MODIFIED', 
                critTaskSerialColumn => 'CRIT_CODE'
            );

            -- RI > Receiving Inspection > Criteria > Instructions
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Inserted Criteria Instructions', 
                sourceTable => 'RI_RESULT', 
                attchmentGrpColumn => 'INST_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PART_NUMBER', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'RISN', 
                joinTable => 'RI_RECORD', 
                joinCondition => 'src.RISN = src2.RISN'
            );

            -- RI > Receiving Inspection > Criteria > Result
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Result', 
                sourceTable => 'RI_RESULT', 
                attchmentGrpColumn => 'RESULT_ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PART_NUMBER', 
                critTaskSerialColumn => 'CRIT_CODE', 
                seqSuppNumColumn => 'RISN', 
                joinTable => 'RI_RECORD', 
                joinCondition => 'src.RISN = src2.RISN'
            );

            -- RI > Receiving Inspection > Result > Inspector Remarks
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Inspector Remarks', 
                sourceTable => 'RI_RECORD', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'RISN'
            );

            -- RI > First Article Inspection
            backfillDmWhereUsed(
                attachmentModule => 'RI', 
                whereUsedModule => 'RI', 
                attachBarName => 'Scope of First Article Inspection', 
                sourceTable => 'RI_FIRST_ARTICLE', 
                attchmentGrpColumn => 'FAI_SCOPE_ATTACH_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'RISN'
            );
    
            -- SM > Supplier Category > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'Supplier Category Comments', 
                sourceTable => 'SR_SETUP', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'REVISION_DATE', 
                revisedByColumn => 'REVISED_BY', 
                paramTypeCodeValue => 'Supplier Category'
            );
    
            -- SM > General > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'General Comments', 
                sourceTable => 'G_VENDOR_HIST', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_MODIFIED', 
                revisedByColumn => 'WHO_MODIFIED', 
                seqSuppNumColumn => 'V_NUMBER', 
                revisionColumn => 'SUPPLIER_REVISION'
            );
            
            -- SM > Survey Results > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'Survey Results Comments', 
                sourceTable => 'G_VENDOR_SURVEY', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                seqSuppNumColumn => 'SUPPLIER'
            );
            
            -- SM > Part Certification > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'Part Certification Comments', 
                sourceTable => 'SR_PN_CERT', 
                attchmentGrpColumn => 'PN_CERT_ATTACHMENT_GRP', 
                dateRevisedColumn => 'CHANGE_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PART_NUMBER', 
                seqSuppNumColumn => 'SUPPLIER_NUMBER'
            );
            
            -- SM > Process Capability > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'Process Capability Comments', 
                sourceTable => 'SR_P_CODES', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'ADD_DATE', 
                revisedByColumn => 'LOGIN_ID', 
                partAssetNumColumn => 'PROCESS_CODE', 
                seqSuppNumColumn => 'SUPPLIER_NUMBER'
            );
            
            -- SM > Qualitative Analysis > Comments
            backfillDmWhereUsed(
                attachmentModule => 'SR', 
                whereUsedModule => 'SR', 
                attachBarName => 'Qualitative Comments', 
                sourceTable => 'SR_QIC_RANKS', 
                attchmentGrpColumn => 'ATTACHMENT_GRP', 
                dateRevisedColumn => 'DATE_REVISED', 
                revisedByColumn => 'REVISED_BY', 
                seqSuppNumColumn => 'SUPPLIER_NUMBER'
            );

            Execute Immediate 'ALTER TRIGGER DM_WHERE_USED_TRG DISABLE';
        END;
		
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
