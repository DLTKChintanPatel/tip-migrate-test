/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/20/2025
   versions: 10.19.3
      issue: TFS-2375774
       desc: Delete unnecessary Q_JOIN entry for the Supplier Master Query    
*/

DECLARE
    filename VARCHAR(10);
    res      NUMBER;
BEGIN
    filename := 'o250520a';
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

            DELETE FROM Q_JOIN WHERE Q_TYPE = 'SM' AND JOIN_TABLE = 'G_VENDOR_SURVEY';
            DELETE FROM Q_JOIN WHERE Q_TYPE = 'SM' AND JOIN_TABLE = 'G_VENDOR_REPORT_SETUP';
            DELETE FROM Q_JOIN WHERE Q_TYPE = 'SM' AND JOIN_TABLE = 'SR_COMMODITY_STATUS';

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