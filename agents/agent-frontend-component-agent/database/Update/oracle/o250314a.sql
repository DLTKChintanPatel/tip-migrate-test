/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 03/14/2025
    versions: 10.19
    issue: 2314790
    desc: Populate missing GT_CAL_CRITERIAHST records
*/

DECLARE
	filename VARCHAR(10);
	res NUMBER;
BEGIN
	filename := 'o250314a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			EXECUTE IMMEDIATE 'MERGE INTO GT_CAL_CRITERIAHST gcch
			USING (
				SELECT GT_CAL_CRITERIA_PK, CRIT_SN, BUSINESS_UNIT, CRIT_DATE, WHO_MODIFIED FROM GT_CAL_CRITERIA
				WHERE TOOL_NUM = ''DFLT'' AND CRIT_CODE=''DFLT'' AND CRIT_REV = 1
			) gcc
			ON (
				gcc.BUSINESS_UNIT = gcch.BUSINESS_UNIT
				AND gcch.TOOL_NUM = ''DFLT''
				AND gcch.CRIT_CODE = ''DFLT''
				AND gcch.CRIT_REV = 1
			)
			WHEN NOT MATCHED THEN
			    INSERT (GT_CAL_CRITERIA_PK, CRIT_SN, TOOL_NUM, CRIT_CODE, CRIT_REV, CRIT_DESC, MEASUREMENT_REQ, ALW_NUM_VALUES, CRIT_DATE, WHO_MODIFIED, BUSINESS_UNIT, NEW_ARTICLE, CAL_ARTICLE, INST_MTSN, CRIT_CODE_ORDER, ATTACHMENT_GRP, PASS_FAIL_REQUIRED, APPLIES_TO_PM_NEW_ARTICLE, APPLIES_TO_PM_WEEKLY, APPLIES_TO_PM_MONTHLY, APPLIES_TO_PM_QUARTERLY, APPLIES_TO_PM_SEMI_ANNUAL, APPLIES_TO_PM_ANNUAL, ATTACHMENT_GRP_TEMPLATE, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, ATTACHMENT_GRP_VIEWABLE, TOOL_NUMBERS_REQUIRED, MINIMUM_NUMBER_TOOLS_REQUIRED, ALLOW_ATTRIBUTE_SPECS, APPLIES_TO_PM_USES, APPLIES_TO_PM_INTERVALS, APPLIES_TO_PM_DAYS)
			    VALUES (gcc.GT_CAL_CRITERIA_PK, gcc.CRIT_SN, ''DFLT'', ''DFLT'', 1, ''Default'', ''F'', ''F'', gcc.CRIT_DATE, gcc.WHO_MODIFIED, gcc.BUSINESS_UNIT, ''T'', ''T'', 0, 1, 0, ''F'', ''F'', ''F'', ''F'' ,''F'', ''F'', ''F'', 0, ''A'', ''T'', ''1'', 0, ''F'', 0, ''F'', ''F'', ''F'', ''F'')';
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