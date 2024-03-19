/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 03/13/2024
   versions: 10.18.1
   issue: TFS-2083015
   desc:  Updating Personnel_ID to be uppercase
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o240313a';
    res := update_begin_step(filename, '10.0.0.17');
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
                EXECUTE IMMEDIATE 'UPDATE TM_PERSONNEL SET PERSONNEL_ID = UPPER(PERSONNEL_ID)';
                EXECUTE IMMEDIATE 'UPDATE TM_PERSONNEL_AUDIT SET PERSONNEL_ID = UPPER(PERSONNEL_ID)';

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