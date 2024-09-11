/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/23/2024
   versions: 10.18.4
      issue: 2203604
       desc: delete redundant data from G_AQL_SAMPLE
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240823a';
	res := update_begin_step(filename, '10.18.4');
	IF res = 1 then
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
			BEGIN
	            EXECUTE IMMEDIATE 'DELETE FROM G_AQL_SAMPLE WHERE (PLAN_CODE, BUSINESS_UNIT) NOT IN (
					(SELECT PLAN_CODE, BUSINESS_UNIT FROM G_SAMPLE_PLANS GROUP BY PLAN_CODE, BUSINESS_UNIT)
					UNION
					(SELECT PLAN_CODE, BUSINESS_UNIT FROM G_AUTO_LEVEL GROUP BY PLAN_CODE, BUSINESS_UNIT)
				)';
	            EXECUTE IMMEDIATE 'DELETE FROM G_AQL_SAMPLE_EXT WHERE G_AQL_SAMPLE_PK NOT IN (SELECT G_AQL_SAMPLE_PK FROM G_AQL_SAMPLE)';
	            EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			 update_end_step(filename);
			 commit;
		END;
	END If;
END;
/

Exit;