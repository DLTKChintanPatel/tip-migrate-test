/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/22/2024
   versions: 10.18.4
      issue: 2203604
       desc: delete duplicate records accross business units keeping records only in MBU and Standalone BU
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

    -- create a cursor for the MBU list
    CURSOR mbu_cursor IS
		WITH MaxRevisions AS (
		    SELECT BUSINESS_UNIT, MAX(BUSINESS_UNIT_REV) AS max_revision
		    FROM G_BUSINESS_UNIT
		    GROUP BY BUSINESS_UNIT
		)
		SELECT bu.BUSINESS_UNIT
		FROM G_BUSINESS_UNIT bu
		JOIN MaxRevisions mr ON bu.BUSINESS_UNIT = mr.BUSINESS_UNIT AND bu.BUSINESS_UNIT_REV = mr.max_revision
		WHERE bu.BU_IS_MASTER_BU='T';

BEGIN
	filename := 'o240822b';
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
			FOR mbu IN mbu_cursor LOOP
				BEGIN
					DELETE FROM G_SAMPLE_PLANS gsp
					WHERE gsp.BUSINESS_UNIT IN ( -- SELECT CBUs OF the MBU
						SELECT bu.BUSINESS_UNIT FROM G_BUSINESS_UNIT bu
						WHERE bu.PARENT_BU=mbu.BUSINESS_UNIT
							AND bu.BU_IS_MASTER_BU='F'
							AND (bu.BUSINESS_UNIT, bu.BUSINESS_UNIT_REV) IN ( -- SELECT BU WITH max REVISION
								SELECT gbu.BUSINESS_UNIT, MAX(gbu.BUSINESS_UNIT_REV) AS max_revision
								FROM G_BUSINESS_UNIT gbu
								GROUP BY gbu.BUSINESS_UNIT
							)
						) AND gsp.PLAN_CODE IN ( -- SELECT SAMPLE_PLANS IN MBU, SIMILAR records FROM CBU will be removed
							SELECT gsp2.PLAN_CODE FROM G_SAMPLE_PLANS gsp2 WHERE gsp2.BUSINESS_UNIT=mbu.BUSINESS_UNIT
						);
				END;
			END LOOP;
			
			BEGIN
				DELETE FROM G_SAMPLE_PLANS_EXT
				WHERE G_SAMPLE_PLANS_PK NOT IN (
					SELECT G_SAMPLE_PLANS_PK FROM G_SAMPLE_PLANS
				);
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