
/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: ENOSIS
   date: 01/15/2025
   versions: 10.19
   issue: 2289518
   desc: Move data from GT_MASTER_USAGE to SFE_TOOL_USAGE table.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
    v_ex NUMBER;
    CURSOR bu_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
    max_id NUMBER;
    bu VARCHAR2(3);
    record_count NUMBER;
	
BEGIN
	filename := 'o250115b';
	res := update_begin_step(filename, '10.19');
	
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
    BEGIN
        SELECT (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'SFE_TOOL_USAGE') THEN 1 ELSE 0 END) +
            (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'GT_MASTER_USAGE') THEN 1 ELSE 0 END) +
            (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS') THEN 1 ELSE 0 END)
        INTO v_ex
        FROM dual;

        IF v_ex = 3 THEN
            BEGIN
                INSERT INTO SFE_TOOL_USAGE (GT_USAGE_SN, MODULE_SN, MODULE, TOOL_NUM, PART_NUMBER, BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, WHO_MODIFIED, DATE_MODIFIED)
                                SELECT gmu.GT_USAGE_SN, gwoos.STEP_SN, 'SFE', gmu.TOOL_NUM, gmu.PART_NUMBER, gmu.BUSINESS_UNIT, gmu.WORK_ORDER, gmu.OPERATION, gmu.STEP_ORDER, gmu.STEP_ORDER_SUB, gmu.LOGINID, gmu.DATE_USED
                                FROM GT_MASTER_USAGE gmu INNER JOIN G_WORK_ORDER_OPERATION_STEPS gwoos 
                                ON gmu.WORK_ORDER = gwoos.WORK_ORDER AND gmu.OPERATION = gwoos.OPERATION_CODE AND gmu.STEP_ORDER = gwoos.STEP_ORDER
                                AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
                                WHERE gmu.MODULE = 'SN'
                                AND gwoos.LAUNCH_EXTERNAL_TYPE = 'N' AND gwoos.OPERATION_STATUS IN ('W', 'S') 
                                AND gwoos.ROUTE_REV = (SELECT MAX(gwoos1.ROUTE_REV)
                                                        FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
                                                        WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
                                                        AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
                                                        AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
                                                        AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                        AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT);

                DELETE FROM GT_MASTER_USAGE 
                                WHERE EXISTS (SELECT 1 FROM G_WORK_ORDER_OPERATION_STEPS gwoos 
                                                WHERE GT_MASTER_USAGE.WORK_ORDER = gwoos.WORK_ORDER 
                                                AND GT_MASTER_USAGE.OPERATION = gwoos.OPERATION_CODE 
                                                AND GT_MASTER_USAGE.STEP_ORDER = gwoos.STEP_ORDER
                                                AND GT_MASTER_USAGE.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB 
                                                AND GT_MASTER_USAGE.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
                                                AND GT_MASTER_USAGE.MODULE = 'SN'
                                                AND gwoos.LAUNCH_EXTERNAL_TYPE = 'N' 
                                                AND gwoos.OPERATION_STATUS IN ('W', 'S') 
                                                AND gwoos.ROUTE_REV = (SELECT MAX(gwoos1.ROUTE_REV)
                                                                        FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
                                                                        WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
                                                                        AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
                                                                        AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
                                                                        AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                                        AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT));

                BEGIN
                    FOR bu_rec IN (SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT) LOOP
                                    
                        SELECT NVL(MAX(GT_USAGE_SN) + 1, 1)
                        INTO max_id
                        FROM SFE_TOOL_USAGE
                        WHERE BUSINESS_UNIT = bu_rec.BUSINESS_UNIT;

                        -- Check if the record exists in Z_NEXT_ID
                        SELECT COUNT(*)
                        INTO record_count
                        FROM Z_NEXT_ID
                        WHERE BUSINESS_UNIT = bu_rec.BUSINESS_UNIT
                        AND FIELD_NAME = 'GT_USAGE_SN'
                        AND TABLE_NAME = 'SFE_TOOL_USAGE';

                        -- If the record exists, delete it
                        IF record_count > 0 THEN
                            DELETE FROM Z_NEXT_ID
                            WHERE BUSINESS_UNIT = bu_rec.BUSINESS_UNIT
                            AND FIELD_NAME = 'GT_USAGE_SN'
                            AND TABLE_NAME = 'SFE_TOOL_USAGE';
                        END IF;

                        DBMS_OUTPUT.PUT_LINE(bu_rec.BUSINESS_UNIT || ' ' || max_id);

                        -- Insert the max value into Z_NEXT_ID table
                        INSERT INTO Z_NEXT_ID (BUSINESS_UNIT, FIELD_NAME, TABLE_NAME, NEXT_ID)
                        VALUES (bu_rec.BUSINESS_UNIT, 'GT_USAGE_SN', 'SFE_TOOL_USAGE', max_id);
                    END LOOP;
                END;

                COMMIT;
                EXCEPTION
                    WHEN OTHERS THEN
                        ROLLBACK;
                        DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
            END;
        END IF;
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
EXIT;