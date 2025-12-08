/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/05/2022
   versions: 10.0.0.17
   issue: TWJ-8498
   desc:  Populate G_WORK_ORDER_CALL_BOARD from existing data
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o221205b';
	res := update_begin_step(filename, '10.0.0.17');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

		-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
		DECLARE
		  v_use_new_names NUMBER := 0;
		  v_insert_sql VARCHAR2(4000);
		BEGIN
		  SELECT COUNT(*) INTO v_use_new_names
		  FROM user_tab_columns
		  WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS' AND column_name = 'AUDIT_TRAIL_REVISION';

		  IF v_use_new_names > 0 THEN
		    v_insert_sql := 'INSERT INTO G_WORK_ORDER_CALL_BOARD (
                        WORK_ORDER,
                        BUSINESS_UNIT,
                        APPROVAL_GROUP,
                        DATE_ADDED,
                        STEP_ORDER,
                        STEP_ORDER_SUB,
                        R_STATUS )
        SELECT sth.WORK_ORDER, sth.BUSINESS_UNIT, goe.INSPECT_APPROVAL_GRP, sth.DATE_MODIFIED, sth.NEXT_OPERATION_STEP_ORDER, sth.NEXT_OPERATION_STEP_ORDER_SUB, ''A''
                FROM SN_TRANS_HIST sth
                INNER JOIN (SELECT WORK_ORDER, BUSINESS_UNIT, MAX(DATE_MODIFIED) as max_date FROM SN_TRANS_HIST sth
                    GROUP BY WORK_ORDER, BUSINESS_UNIT)	sth_max
                        ON sth.WORK_ORDER = sth_max.WORK_ORDER
                        AND sth.BUSINESS_UNIT = sth_max.BUSINESS_UNIT
                        AND sth.DATE_MODIFIED = sth_max.max_date
                INNER JOIN (
                        SELECT
                                gwoos.*
                        from
                                G_WORK_ORDER_OPERATION_STEPS gwoos
                                INNER JOIN (
                                        SELECT
                                                WORK_ORDER,
                                                STEP_ORDER,
                                                STEP_ORDER_SUB,
                                                BUSINESS_UNIT,
                                                MAX(AUDIT_TRAIL_REVISION) AS max_audit_trail_revision
                                        from
                                                G_WORK_ORDER_OPERATION_STEPS
                                        GROUP BY
                                                WORK_ORDER,
                                                STEP_ORDER,
                                                STEP_ORDER_SUB,
                                                BUSINESS_UNIT
                                        ) max_route_rev_gwoos
                                                ON max_route_rev_gwoos.WORK_ORDER = gwoos.WORK_ORDER
                                                AND max_route_rev_gwoos.STEP_ORDER = gwoos.STEP_ORDER
                                                AND max_route_rev_gwoos.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                AND max_route_rev_gwoos.max_audit_trail_revision = gwoos.AUDIT_TRAIL_REVISION
                                                AND gwoos.BUSINESS_UNIT = max_route_rev_gwoos.BUSINESS_UNIT
                        ) gwoos
                                ON gwoos.WORK_ORDER = sth.WORK_ORDER
                                AND gwoos.STEP_ORDER = sth.NEXT_OPERATION_STEP_ORDER
                                AND gwoos.STEP_ORDER_SUB = sth.NEXT_OPERATION_STEP_ORDER_SUB
                                AND gwoos.BUSINESS_UNIT = sth.BUSINESS_UNIT
                                AND (gwoos.LAUNCH_EXTERNAL_TYPE = ''S'' OR gwoos.LAUNCH_EXTERNAL_TYPE = ''I'')
                                AND gwoos.OPERATION_STATUS <> ''C''
                INNER JOIN G_OPERATION_EXT goe ON
                        goe.OPERATION_CODE = gwoos.OPERATION_CODE AND goe.REVISION = gwoos.OPCODE_REVISION
                        AND goe.BUSINESS_UNIT = gwoos.BUSINESS_UNIT AND (goe.INSPECT_APPROVAL_GRP IS NOT NULL AND goe.INSPECT_APPROVAL_GRP <> '''')
                WHERE sth.NEXT_OPERATION_STEP_ORDER IS NOT NULL
                        AND sth.NEXT_OPERATION_STEP_ORDER <> 0
                        AND sth.NEXT_OPERATION_STEP_ORDER_SUB IS NOT NULL
                        AND sth.NEXT_OPERATION_STEP_ORDER_SUB <> 0';
		  ELSE
		    v_insert_sql := 'INSERT INTO G_WORK_ORDER_CALL_BOARD (
                        WORK_ORDER,
                        BUSINESS_UNIT,
                        APPROVAL_GROUP,
                        DATE_ADDED,
                        STEP_ORDER,
                        STEP_ORDER_SUB,
                        R_STATUS )
        SELECT sth.WORK_ORDER, sth.BUSINESS_UNIT, goe.INSPECT_APPROVAL_GRP, sth.DATE_MODIFIED, sth.NEXT_OPERATION_STEP_ORDER, sth.NEXT_OPERATION_STEP_ORDER_SUB, ''A''
                FROM SN_TRANS_HIST sth
                INNER JOIN (SELECT WORK_ORDER, BUSINESS_UNIT, MAX(DATE_MODIFIED) as max_date FROM SN_TRANS_HIST sth
                    GROUP BY WORK_ORDER, BUSINESS_UNIT)	sth_max
                        ON sth.WORK_ORDER = sth_max.WORK_ORDER
                        AND sth.BUSINESS_UNIT = sth_max.BUSINESS_UNIT
                        AND sth.DATE_MODIFIED = sth_max.max_date
                INNER JOIN (
                        SELECT
                                gwoos.*
                        from
                                G_WORK_ORDER_OPERATION_STEPS gwoos
                                INNER JOIN (
                                        SELECT
                                                WORK_ORDER,
                                                STEP_ORDER,
                                                STEP_ORDER_SUB,
                                                BUSINESS_UNIT,
                                                MAX(ROUTE_REV) AS max_route_rev
                                        from
                                                G_WORK_ORDER_OPERATION_STEPS
                                        GROUP BY
                                                WORK_ORDER,
                                                STEP_ORDER,
                                                STEP_ORDER_SUB,
                                                BUSINESS_UNIT
                                        ) max_route_rev_gwoos
                                                ON max_route_rev_gwoos.WORK_ORDER = gwoos.WORK_ORDER
                                                AND max_route_rev_gwoos.STEP_ORDER = gwoos.STEP_ORDER
                                                AND max_route_rev_gwoos.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                AND max_route_rev_gwoos.max_route_rev = gwoos.ROUTE_REV
                                                AND gwoos.BUSINESS_UNIT = max_route_rev_gwoos.BUSINESS_UNIT
                        ) gwoos
                                ON gwoos.WORK_ORDER = sth.WORK_ORDER
                                AND gwoos.STEP_ORDER = sth.NEXT_OPERATION_STEP_ORDER
                                AND gwoos.STEP_ORDER_SUB = sth.NEXT_OPERATION_STEP_ORDER_SUB
                                AND gwoos.BUSINESS_UNIT = sth.BUSINESS_UNIT
                                AND (gwoos.LAUNCH_EXTERNAL_TYPE = ''S'' OR gwoos.LAUNCH_EXTERNAL_TYPE = ''I'')
                                AND gwoos.OPERATION_STATUS <> ''C''
                INNER JOIN G_OPERATION_EXT goe ON
                        goe.OPERATION_CODE = gwoos.OPERATION_CODE AND goe.REVISION = gwoos.OPCODE_REVISION
                        AND goe.BUSINESS_UNIT = gwoos.BUSINESS_UNIT AND (goe.INSPECT_APPROVAL_GRP IS NOT NULL AND goe.INSPECT_APPROVAL_GRP <> '''')
                WHERE sth.NEXT_OPERATION_STEP_ORDER IS NOT NULL
                        AND sth.NEXT_OPERATION_STEP_ORDER <> 0
                        AND sth.NEXT_OPERATION_STEP_ORDER_SUB IS NOT NULL
                        AND sth.NEXT_OPERATION_STEP_ORDER_SUB <> 0';
		  END IF;

		  BEGIN
		    EXECUTE IMMEDIATE v_insert_sql;
		  EXCEPTION
		    WHEN table_not_exists THEN
		      NULL;
		  END;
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

Exit;