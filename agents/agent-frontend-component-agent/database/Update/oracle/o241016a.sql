/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 16/10/2024
   versions: 10.19
   issue: 2219515
   desc: Set with the value 0 when CRIT_SN column is null in RI_COMM_CRIT and RI_COMM_CRIT_HIST Table.
*/
DECLARE 
    filename varchar(10);
    res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o241016a';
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
		UPDATE RI_COMM_CRIT SET CRIT_SN = 0 WHERE CRIT_SN is NULL;
        UPDATE RI_COMM_CRIT_HIST SET CRIT_SN = 0 WHERE CRIT_SN is NULL;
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