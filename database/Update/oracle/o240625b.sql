/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 06/03/2024
   versions: 10.18.3
      issue: 2154142
       desc: Backfill the DM_WHERE_USED table for DM documents linked to the SN_SPEC_INSTRUCTIONS before version 18.0
*/


DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
BEGIN
	filename := 'o240603b';
	res := update_begin_step(filename, '10.18.3');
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
		
		EXECUTE IMMEDIATE '
        MERGE INTO DM_WHERE_USED target
        USING (
            SELECT 
                grp.ATTACHMENT_GRP,
                grp.AT_SN,
                grp.BUSINESS_UNIT,
                crit.DMSN,
                crit.STORE_DOC,
                src.DATE_MODIFIED,
                src.WHO_MODIFIED,
                src.OPERATION_CODE,
                src.PART_NUMBER,
                src.SPEC_INST_SN,
                src_ext.PLAN_NUMBER,
                src_ext.PLAN_REVISION
            FROM SN_SPEC_INSTRUCTIONS src
            JOIN SN_SPEC_INSTRUCTIONS_EXT src_ext
                ON src.SN_SPEC_INSTRUCTIONS_PK = src_ext.SN_SPEC_INSTRUCTIONS_PK
            JOIN SN_GRP_TO_ATTACH grp
                ON grp.ATTACHMENT_GRP = src.ATTACHMENT_GRP
                    AND grp.BUSINESS_UNIT = src.BUSINESS_UNIT
                    AND grp.R_STATUS = ''A''
            JOIN SN_CRIT_ATTACH crit
                ON crit.AT_SN = grp.AT_SN
                    AND crit.AT_REV = grp.AT_REV
                    AND crit.BUSINESS_UNIT = grp.BUSINESS_UNIT
                    AND crit.DMSN > 0
        ) AS source
        ON (target.AT_SN = source.AT_SN
            AND target.MODULE_CODE = ''SN''
            AND target.BUSINESS_UNIT = source.BUSINESS_UNIT)
        WHEN MATCHED THEN
            UPDATE SET
                target.PART_ASSET_NUM = source.PART_NUMBER,
                target.ATTACH_BAR_NAME = ''Instruction'',
                target.SEQ_SUPP_NUM = source.SPEC_INST_SN
            WHERE target.ATTACH_BAR_NAME IS NULL
        WHEN NOT MATCHED BY TARGET THEN
            INSERT (DMSN, ATTACHMENT_GRP, AT_SN, MODULE_CODE, DATE_REVISED, 
                REVISED_BY, PLAN_NUMBER, PLAN_REVISION, OPERATION_CODE, 
                LINKED, BUSINESS_UNIT, PART_ASSET_NUM, ATTACH_BAR_NAME, SEQ_SUPP_NUM)
            VALUES (source.DMSN, source.ATTACHMENT_GRP, source.AT_SN, ''SN'', source.DATE_MODIFIED, 
                source.WHO_MODIFIED, source.PLAN_NUMBER, source.PLAN_REVISION, source.OPERATION_CODE, 
                source.STORE_DOC, source.BUSINESS_UNIT, source.PART_NUMBER, ''Instruction'', source.SPEC_INST_SN)
        ';

		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	END IF;
END;
/
EXIT;