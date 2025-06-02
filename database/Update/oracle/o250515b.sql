/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 05/15/2025
    versions: 10.19.3
    issue: 1915369
    desc: Updating new column SURVEY_BY_VALIDATE in the tables SR_SETUP and SR_SETUP_HIST to 'O' if it is NULL.
*/

DECLARE
    filename           VARCHAR(10);
    res                NUMBER;
    column_not_exists  EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o250515b';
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

			
			-- This is a corresponding script of m250515b and it is an empty script because we do not need to update rows with value of SURVEY_BY_VALIDATE as NULL to default 'O' beacsue oracle already sets it to default when creating that column.
			
			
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