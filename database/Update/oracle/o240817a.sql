/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/17/2024
   versions: 10.18.4
      issue: 2205854
       desc: Add new nullable columns (IS_SERIALIZED and IS_TRACEABLE_CONTROLLED) to STG_RECEIVER table
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240817a';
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
				SELECT COUNT(*) INTO res FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'STG_RECEIVER' AND COLUMN_NAME = 'IS_SERIAL_CONTROLLED';
				IF res = 0 THEN
					BEGIN
						EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER ADD IS_SERIALIZED VARCHAR2(1)';
						EXCEPTION
							WHEN table_not_exists THEN NULL;
							WHEN column_exists THEN NULL;
					END;
				END IF;
			END;
			
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER ADD IS_TRACEABLE_CONTROLLED VARCHAR2(1)';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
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