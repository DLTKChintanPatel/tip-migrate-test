/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/24/2024
   versions: 10.19
      issue: 2240124
       desc: 
            - Add REVISION column to G_ITEM_MASTER, G_ITEM_MASTER_REL_SEGMENT, G_ALT_ITEM, G_PN_TO_OPERATION tables.
            - Add REVISION, WHO_MODIFIED, and DATE_MODIFIED columns to G_ITEM_MASTER_INT_CONTROL table.
*/

DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o240924a';
	res := update_begin_step(filename, '10.9');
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
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER ADD REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT ADD REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ALT_ITEM ADD REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_PN_TO_OPERATION ADD REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD REVISION NUMBER(10, 0) DEFAULT 1';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD WHO_MODIFIED VARCHAR2(8) DEFAULT ''system''';
        EXCEPTION
            WHEN column_exists THEN NULL;
        END;
		
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD DATE_MODIFIED DATE DEFAULT SYSDATE WITH VALUES';
        EXCEPTION
            WHEN column_exists THEN NULL;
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