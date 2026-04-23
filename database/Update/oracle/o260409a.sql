/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Asik Gazi
       date: 04/09/2026
   versions: 10.20
      issue: 2593733
       desc: Fix incorrect SQL escaping in Q_OPERATION template for WHICH_IS_BLANK (SFEpriority, ID=306).
             The Oracle INSERT had two quotes storing a single unmatched quote instead of four quotes
             storing an empty string literal ''. The malformed template caused Hibernate's parameter
             scanner to enter "inside string" state after the criteria, making :loginId and :businessUnit
             invisible in the export restriction CTEs and producing "No parameter named ':businessUnit'".
*/

set serveroutput on;

DECLARE
    filename    VARCHAR2(10);
    res         NUMBER;

BEGIN
    filename := 'o260409a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(CONCAT('skipped ', filename));
        RETURN;
    END IF;

    dbms_output.put_line(CONCAT('execute ', filename));
    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    UPDATE Q_OPERATION
    SET TEMPLATE = '(col is null or col = '''')'
    WHERE ID = '306'
      AND Q_OP_GROUP_NAME = 'SFEpriority'
      AND TEMPLATE = '(col is null or col = '')';

    dbms_output.put_line('Updated Q_OPERATION ID=306 WHICH_IS_BLANK template for SFEpriority');

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

END;

/
EXIT;
