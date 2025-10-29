/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 05/15/2025
    versions: 10.19.3
    issue: 1915369
    desc: Addding new column SURVEY_BY_VALIDATE in the tables SR_SETUP and SR_SETUP_HIST.
*/

DECLARE
    filename           VARCHAR(10);
    res                NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
    filename := 'o250515a';
    res := update_begin_step(filename, '10.19.3');

    IF res = 1 THEN
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
            RETURN;
        END;
    ELSE
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));

            -- ----------------------------------------------------------------------
            -- Put all SQL statements here
            -- ----------------------------------------------------------------------

			BEGIN
			    EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP ADD SURVEY_BY_VALIDATE VARCHAR2(1) DEFAULT ''O''';
                EXCEPTION
                    WHEN table_not_exists THEN NULL;
                    WHEN column_exists THEN NULL;
			END;
			
            BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE SR_SETUP_HIST ADD SURVEY_BY_VALIDATE VARCHAR2(1) DEFAULT ''O''';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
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