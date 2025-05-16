/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/14/2025
   versions: 10.19.1
      issue: TFS-2339841
       desc: Make PART_REVISION column nullable in the RI_MASTER, RI_SKIP_LOT_HIST, and RI_FIRST_RCPT_HIST table.
*/

DECLARE
    filename           VARCHAR(10);
    res                NUMBER;
    column_not_exists  EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	already_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_null, -1451);
BEGIN
    filename := 'o250514a';
    res := update_begin_step(filename, '10.19.1');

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
                EXECUTE IMMEDIATE 'ALTER TABLE RI_MASTER MODIFY PART_REVISION NULL';
            EXCEPTION
                WHEN column_not_exists THEN NULL;
				WHEN already_null THEN NULL;
            END;

            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE RI_SKIP_LOT_HIST MODIFY PART_REVISION NULL';
            EXCEPTION
                WHEN column_not_exists THEN NULL;
				WHEN already_null THEN NULL;
            END;

            BEGIN
                EXECUTE IMMEDIATE 'ALTER TABLE RI_FIRST_RCPT_HIST MODIFY PART_REVISION NULL';
            EXCEPTION
                WHEN column_not_exists THEN NULL;
				WHEN already_null THEN NULL;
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