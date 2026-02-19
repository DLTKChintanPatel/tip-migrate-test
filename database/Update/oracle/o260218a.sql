/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Asik Gazi
       date: 02/18/2026
   versions: 10.20.0
      issue: 2593733
       desc: Fix Q_JOIN entries for gwoplwc/gwopnwc that reference renamed column ROUTE_REV
             (column was renamed to AUDIT_TRAIL_REVISION in G_WORK_ORDER_OPERATION_STEPS by o251028e,
             but Q_JOIN entries inserted by o230427b were not updated)
*/

DECLARE
    filename varchar(10);
    res NUMBER;
BEGIN
    filename := 'o260218a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));

        -- Update Q_JOIN entries for gwoplwc and gwopnwc that still reference ROUTE_REV
        -- These entries were inserted by o230427b on databases where AUDIT_TRAIL_REVISION
        -- did not yet exist; o251028e renamed the column but did not update Q_JOIN.
        UPDATE Q_JOIN
        SET JOIN_TEXT = REPLACE(JOIN_TEXT, 'ROUTE_REV', 'AUDIT_TRAIL_REVISION')
        WHERE JOIN_TABLE IN ('gwoplwc', 'gwopnwc')
        AND JOIN_TEXT LIKE '%ROUTE_REV%';

        dbms_output.put_line('Updated Q_JOIN entries for gwoplwc/gwopnwc to use AUDIT_TRAIL_REVISION');

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        COMMIT;

        dbms_output.put_line(concat('complete ', filename));
    END IF;
END;
/

EXIT;
