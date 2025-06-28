
/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: ENOSIS
   date: 01/15/2025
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
	editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	
BEGIN
	filename := 'o250115a';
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
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX SFE_TOOL_USAGE001 ON SFE_TOOL_USAGE (GT_USAGE_SN, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX SFE_TOOL_USAGE002 ON SFE_TOOL_USAGE (  MODULE, MODULE_SN, TOOL_NUM, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX SFE_TOOL_USAGE003 ON SFE_TOOL_USAGE (  BUSINESS_UNIT, TOOL_NUM, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB)';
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
				WHEN editionable_error THEN NULL;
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