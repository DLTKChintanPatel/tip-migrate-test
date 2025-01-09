
/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: ENOSIS
   date: 12/31/2024
   versions: 10.19
   issue: 2289518
   desc: Add SFE_TOOL_USAGE table.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
    v_ex NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
    CURSOR bu_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
    max_id NUMBER;
    bu VARCHAR2(3);
	
BEGIN
	filename := 'o241231a';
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
			EXECUTE IMMEDIATE 'CREATE TABLE SFE_TOOL_USAGE (
            GT_USAGE_SN NUMBER(10,0) NOT NULL,
            MODULE_SN NUMBER(10,0) NOT NULL,
            MODULE VARCHAR2(3) NOT NULL,
            TOOL_NUM VARCHAR2(32) NOT NULL,
            PART_NUMBER VARCHAR2(50),
            BUSINESS_UNIT VARCHAR2(3) NOT NULL,
            WORK_ORDER VARCHAR2(50),
            OPERATION_CODE VARCHAR2(15) NULL,
            STEP_ORDER NUMBER(10,0),
            STEP_ORDER_SUB NUMBER(10,0) NULL,
            WHO_MODIFIED VARCHAR2(8),
            DATE_MODIFIED DATE,
            SFE_TOOL_USAGE_PK numeric(10,0) NOT NULL,
            CONSTRAINT SFE_TOOL_USAGE_PK PRIMARY KEY (SFE_TOOL_USAGE_PK)
            )';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX SFE_TOOL_USAGE001 ON SFE_TOOL_USAGE (GT_USAGE_SN ASC, BUSINESS_UNIT ASC)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX SFE_TOOL_USAGE002 ON SFE_TOOL_USAGE (  MODULE ASC  , MODULE_SN ASC  , TOOL_NUM ASC  , BUSINESS_UNIT ASC)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX SFE_TOOL_USAGE003 ON SFE_TOOL_USAGE (  BUSINESS_UNIT ASC  , TOOL_NUM ASC  , OPERATION_CODE ASC  , STEP_ORDER ASC  , STEP_ORDER_SUB ASC)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE SFE_TOOL_USAGE_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER SFE_TOOL_USAGE_TRG 
				BEFORE INSERT ON SFE_TOOL_USAGE 
				FOR EACH ROW 
				WHEN ((NEW.SFE_TOOL_USAGE_PK IS NULL) OR (NEW.SFE_TOOL_USAGE_PK < 1)) 
				BEGIN 
					:NEW.SFE_TOOL_USAGE_PK := SFE_TOOL_USAGE_SEQ.NEXTVAL; 
				END;';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
    BEGIN
        SELECT (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'SFE_TOOL_USAGE') THEN 1 ELSE 0 END) +
            (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'GT_MASTER_USAGE') THEN 1 ELSE 0 END) +
            (CASE WHEN EXISTS (SELECT 1 FROM all_tables WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS') THEN 1 ELSE 0 END)
        INTO v_ex
        FROM dual;

        IF v_ex = 3 THEN
            BEGIN
                BEGIN
                    EXECUTE IMMEDIATE 'INSERT INTO SFE_TOOL_USAGE (GT_USAGE_SN, MODULE_SN, MODULE, TOOL_NUM, PART_NUMBER, BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, WHO_MODIFIED, DATE_MODIFIED)
                                    SELECT gmu.GT_USAGE_SN, gwoos.STEP_SN, ''SFE'', gmu.TOOL_NUM, gmu.PART_NUMBER, gmu.BUSINESS_UNIT, gmu.WORK_ORDER, gmu.OPERATION, gmu.STEP_ORDER, gmu.STEP_ORDER_SUB, gmu.LOGINID, gmu.DATE_USED
                                    FROM GT_MASTER_USAGE gmu INNER JOIN G_WORK_ORDER_OPERATION_STEPS gwoos 
                                    ON gmu.WORK_ORDER = gwoos.WORK_ORDER AND gmu.OPERATION = gwoos.OPERATION_CODE AND gmu.STEP_ORDER = gwoos.STEP_ORDER
                                    AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
                                    WHERE gmu.MODULE = ''SN''
                                    AND gwoos.LAUNCH_EXTERNAL_TYPE = ''N'' AND gwoos.OPERATION_STATUS IN (''W'', ''S'') 
                                    AND gwoos.ROUTE_REV = (SELECT MAX(gwoos1.ROUTE_REV)
                                                            FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
                                                            WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
                                                            AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
                                                            AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
                                                            AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                            AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT)';

                    EXECUTE IMMEDIATE 'DELETE FROM GT_MASTER_USAGE 
                                    WHERE EXISTS (SELECT 1 FROM G_WORK_ORDER_OPERATION_STEPS gwoos 
                                                    WHERE GT_MASTER_USAGE.WORK_ORDER = gwoos.WORK_ORDER 
                                                    AND GT_MASTER_USAGE.OPERATION = gwoos.OPERATION_CODE 
                                                    AND GT_MASTER_USAGE.STEP_ORDER = gwoos.STEP_ORDER
                                                    AND GT_MASTER_USAGE.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB 
                                                    AND GT_MASTER_USAGE.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
                                                    AND GT_MASTER_USAGE.MODULE = ''SN''
                                                    AND gwoos.LAUNCH_EXTERNAL_TYPE = ''N'' 
                                                    AND gwoos.OPERATION_STATUS IN (''W'', ''S'') 
                                                    AND gwoos.ROUTE_REV = (SELECT MAX(gwoos1.ROUTE_REV)
                                                                            FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
                                                                            WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
                                                                            AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
                                                                            AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
                                                                            AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
                                                                            AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT))';

                    BEGIN
                        OPEN bu_cursor;
                        LOOP
                            FETCH bu_cursor INTO bu;
                            EXIT WHEN bu_cursor%NOTFOUND;

                            -- Get the maximum GT_USAGE_SN for the current BU or 1 if there are no rows
                            SELECT NVL(MAX(GT_USAGE_SN) + 1, 1) INTO max_id 
                            FROM SFE_TOOL_USAGE 
                            WHERE BUSINESS_UNIT = bu;

                            -- Insert the max value into Z_NEXT_ID table
                            INSERT INTO Z_NEXT_ID (BUSINESS_UNIT , FIELD_NAME , TABLE_NAME , NEXT_ID ) VALUES (bu, 'GT_USAGE_SN', 'SFE_TOOL_USAGE', max_id );
                        END LOOP;
                        CLOSE bu_cursor;
                    END;

                    COMMIT;
                EXCEPTION
                    WHEN OTHERS THEN
                        ROLLBACK;
                        dbms_output.put_line('Error occurred during migration or deletion. Transaction rolled back.');
                END;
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