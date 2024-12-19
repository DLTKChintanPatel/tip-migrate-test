/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 12/19/2024
   versions: 10.19
   issue: 2295772
   desc: Add "Program Code" to Find and Query Builder for IP.
*/

DECLARE
	filename VARCHAR(10);
	res NUMBER;

BEGIN
	filename := 'o241219a';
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
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1436, ''PROGRAM_CODE'', ''IP_GROUP'', ''text'', ''IP_RECORD.PROGRAM_CODE'', ''T'')';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME) VALUES(''IP'', 1436, 72, ''IP_GROUP'', ''textfind'', ''programFindForm'')';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;

            BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME) VALUES(''IP'', 1436, 8, ''textfind'', ''programFindForm'')';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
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