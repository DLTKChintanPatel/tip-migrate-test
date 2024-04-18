/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/08/2024
   versions: 10.18.1
      issue: BUG 2111064
       desc: Remove the R_STATUS column from the Q_SAVED_QUERY_SEC_GRP_REL and Q_SAVED_QUERY_AC_ID_REL tables after deleting the inactive records (R_STATUS == 'I').
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
    filename := 'o240408a';
    res := update_begin_step(filename, '10.18.1');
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
                EXECUTE IMMEDIATE 'DELETE FROM Q_SAVED_QUERY_SEC_GRP_REL WHERE R_STATUS = ''I'' '; 
                EXECUTE IMMEDIATE 'ALTER TABLE Q_SAVED_QUERY_SEC_GRP_REL DROP COLUMN R_STATUS';               
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
                    WHEN column_not_exists THEN
                        NULL;
            END;

            BEGIN
                EXECUTE IMMEDIATE 'DELETE FROM Q_SAVED_QUERY_AC_ID_REL WHERE R_STATUS = ''I'' '; 
                EXECUTE IMMEDIATE 'ALTER TABLE Q_SAVED_QUERY_AC_ID_REL DROP COLUMN R_STATUS';               
                EXCEPTION
                    WHEN table_not_exists THEN
                        NULL;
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

EXIT;