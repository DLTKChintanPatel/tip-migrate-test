/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Krishna Mittal
       date: 04/15/2026
   versions: 10.20
      issue: 2647782
       desc: Remove IP_RECORD-based Q_FIELD entries from SM Q_TYPE_FIELDS and
             Q_TYPE_QUICKFIELD. The IP_TYPE field (DB_FIELD = IP_RECORD.TYPE_CODE)
             was incorrectly present in the Supplier Master query builder. IP_RECORD
             is not joined in the SM supplier list CTE and has no Q_JOIN entry for SM,
             causing a DB error when the field is used in an SM query.
*/

DECLARE
    filename VARCHAR(10);
    res      NUMBER;
BEGIN
    filename := 'o260415a';
    res := update_begin_step(filename, '10.20');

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

            DELETE FROM Q_TYPE_FIELDS
            WHERE Q_TYPE = 'SM'
              AND Q_FIELD_ID IN (SELECT ID FROM Q_FIELD WHERE DB_FIELD LIKE 'IP_RECORD.%');

            DELETE FROM Q_TYPE_QUICKFIELD
            WHERE Q_TYPE = 'SM'
              AND Q_FIELD_ID IN (SELECT ID FROM Q_FIELD WHERE DB_FIELD LIKE 'IP_RECORD.%');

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
