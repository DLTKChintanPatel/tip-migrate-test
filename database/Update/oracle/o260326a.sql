/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Ramesh Kumar S
       date: 03/26/2026
   versions: 10.20
      issue: 2630314
       desc: Register DELA as a menu item in AC_MENU_WEB for Menu Item Access support (JMW-0001.03/0001.04)
             Adds 'tsDela' as a Tab entry under Global Product Parameters (frmGSetup, MENU_ID=331)
             so TIP admins can configure per-security-group Dela access via AC > Security Group > Menu Item Access.
*/

set serveroutput on;

DECLARE
    filename    VARCHAR2(10);
    res         NUMBER;
    nextMenuId  NUMBER;
    moduleSeq   NUMBER;
    recordExists NUMBER;

BEGIN
    filename := 'o260326a';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        dbms_output.put_line(CONCAT('skipped ', filename));
        RETURN;
    END IF;

    dbms_output.put_line(CONCAT('execute ', filename));
    -- ----------------------------------------------------------------------
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Register DELA as a Tab under Global Product Parameters (frmGSetup, MENU_ID=331)
    SELECT COUNT(*) INTO recordExists
    FROM AC_MENU_WEB
    WHERE MENU_ITEM = 'tsDela' AND MODULE_TYPE = 'AC';

    IF recordExists = 0 THEN
        -- Use MAX(1199, current_max) + 1 to stay clear of hardcoded IDs in earlier scripts (e.g. m250508a uses 1165/1166)
        SELECT CASE WHEN MAX(MENU_ID) < 1199 THEN 1200 ELSE MAX(MENU_ID) + 1 END INTO nextMenuId FROM AC_MENU_WEB;
        SELECT NVL(MAX(MODULE_SEQ), 0) + 1 INTO moduleSeq  FROM AC_MENU_WEB WHERE MODULE_TYPE = 'AC';

        INSERT INTO AC_MENU_WEB (MENU_ID, MENU_ITEM, MENU_ITEM_DESC, MENU_TYPE, MODULE_TYPE, PARENT_MENU_ID, MODULE_SEQ)
        VALUES (nextMenuId, 'tsDela', 'DELA', 'T', 'AC', 331, moduleSeq);

        dbms_output.put_line('Inserted tsDela into AC_MENU_WEB with MENU_ID: ' || nextMenuId);
    ELSE
        dbms_output.put_line('tsDela (AC) already exists in AC_MENU_WEB, skipping');
    END IF;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

END;

/
EXIT;
