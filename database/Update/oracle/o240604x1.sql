/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/04/2024
   versions: 10.19
   issue: TFS-1920646
   desc:  Updating PART_REVISION of RI_CRITERIA to be uppercase
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o240604x1';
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
        --            Put all SQL statements here
        -- ----------------------------------------------------------------------

            BEGIN
                EXECUTE IMMEDIATE 'UPDATE RI_CRITERIA SET PART_REVISION = UPPER(PART_REVISION)';

                EXCEPTION
                    WHEN column_not_exists THEN
                        NULL;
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

Exit;