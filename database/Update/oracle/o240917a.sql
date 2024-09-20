/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
        date: 09/17/2024
    versions: 10.19
    issue(s): PBI 2163769, DEV TASK 2163791, SUB TASK 2221403
        desc: Add DEFAULT_POPUP_CHECKBOX to CA_PROCESS_REPORT
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240917a';
	res := update_begin_step(filename, '10.19');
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
            	EXECUTE IMMEDIATE 'ALTER TABLE CA_PROCESS_REPORT ADD DEFAULT_POPUP_CHECKBOX VARCHAR2(1) NOT NULL DEFAULT ''F''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_exists THEN NULL;
            END;

            ----------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			 update_end_step(filename);
			 commit;
		END;
	END If;
END;
/

Exit;